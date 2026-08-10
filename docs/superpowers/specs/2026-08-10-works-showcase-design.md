# Works Showcase + Detail Pages — Design

**Date:** 2026-08-10
**Status:** Approved
**Scope:** Rebuild the `/works` index, add `/works/:slug` detail pages, fix dead project links, add image/iframe fallbacks.

## 1. Goal

When a work is clicked anywhere on the site, it opens a dedicated detail page for proper viewing — with a web preview (live iframe where possible), the project's images, metadata, and links. The `/works` page becomes a real showcase index instead of a list of dead `#` links.

## 2. Constraints (from DESIGN.md)

- Brutalist: type and negative space are the entire structure. No cards, no icons, no gradients, no synthesized shades.
- Exactly two interactions: a color shift and a font-weight shift. No new hover effects.
- The rule (`--rule-width`) is the only structural device. Content images (screenshots, artwork) are content, not decoration.
- Tags are bracket-style `[ React ]`. Mono type marks everything that is data.
- All transitions gated by `prefers-reduced-motion`; existing `.btn`, `.ledger-row`, `.tag`, `.empty-state-*`, `.loading` primitives are reused, not replaced.

## 3. Routes

| Route | Element | Notes |
|---|---|---|
| `/works` | `WorksPage` (rebuilt) | Showcase index — ledger rows only |
| `/works/:slug` | `WorkDetailPage` (new) | Looks up via existing `getProjectBySlug` |
| unknown `/works/:slug` | `NotFoundPage` | Existing page re-rendered |

- Home featured-work rows (ProfilePage) currently link `to="#"` → change to `/works/{slug.current}`.
- Discipline stub pages (`/game-dev`, `/graphic-design`, `/software-dev`) currently have no project lists; they stay "Coming Soon" in this scope. Their stub content does not link to projects, so no link changes are needed there. Future work may add filtered lists; out of scope here.

## 4. Index page (`/works`)

- Keep the existing ledger-row markup exactly: index number, title, meta line (mode label + first 3 technologies), divided by the thick rule.
- Only change: `Link to="#"` becomes `Link to={"/works/" + project.slug.current}`.
- No images, no new visual structure. Empty state remains `Nothing here yet.`

## 5. Detail page (`/works/:slug`)

Rendered inside `PageReveal`, with `data-mode` set to the project's mode so accent/hover/labels follow the project's discipline (same cascade trick ProfilePage's discipline grid uses).

Layout, top to bottom:

1. **Back link** — `.btn` `← Back to works`.
2. **Preview block** (framed by the thick rule):
   - `liveUrl` present → live `<iframe>` with a mono `Loading preview…` label, plus a mono `Preview / Images` toggle.
   - Toggle switched to Images, or no `liveUrl` → gallery of `ImageWithFallback` (each image stacked full-width, separated by the hairline rule).
   - No images → typographic placeholder: project title + `No preview available.` + live/source link if present.
3. **Title** — display type, `font-light`, hover → `font-extrabold` (the approved weight-shift interaction).
4. **Description** — body copy.
5. **Tech tags** — existing bracket `[ React ]` tags.
6. **Metadata row** — mono line: `year · status · mode label`.
7. **Links** — `.btn` `Visit live site` (if liveUrl) + `.btn` `Source` (if githubUrl), both `target="_blank"` `rel="noopener noreferrer"`.
8. **Bottom** — `.btn` `Back to works`.

## 6. Fallbacks

### 6.1 Images — `ImageWithFallback`

New component: given `src` + `onError`, on load failure advance to the next image in the project's `images[]`; when the list is exhausted, render the typographic placeholder. Handles both broken local paths (e.g. `/assets/projects/nature-1.jpg` does not exist on disk) and remote failures (unsplash). Uses a native `<img>` with `alt={project.title}`.

### 6.2 Iframe

X-Frame-Options / CSP blocking is not reliably detectable cross-origin, so there is **no** fragile onload/timeout detection hack. Instead the `Preview / Images` toggle is the escape hatch: if a site refuses to embed, the user switches to the image gallery. The iframe is framed by the thick rule and carries the `.loading` label until load.

### 6.3 Unknown slug

Render the existing `NotFoundPage` component (its copy is already site-appropriate).

### 6.4 No metadata

Missing `liveUrl` / `githubUrl` / `images` simply omit their sections; nothing renders a dangling link. `year`, `status`, `technologies` are optional in the type and already optional-able in the data.

## 7. Data

No data edits. `getProjectBySlug(slug)` already exists in `src/data/index.ts` and returns `Project | undefined`.

## 8. Files

| File | Action |
|---|---|
| `src/App.tsx` | Add `/works/:slug` route |
| `src/pages/WorksPage.tsx` | Wire rows to `/works/{slug.current}` |
| `src/pages/ProfilePage.tsx` | Wire featured rows to `/works/{slug.current}` |
| `src/pages/WorkDetailPage.tsx` | New page |
| `src/components/ImageWithFallback.tsx` | New component |
| `src/tokens/works.css` | New small file for the preview block/iframe framing + placeholder, imported from `index.css` (which imports token files one per line). Reuses existing tokens. If it approaches 100 lines, split. |

## 9. Testing / verification

- `npm run build` (runs `tsc && vite build` — so it is also the typecheck) passes.
- `npm run lint` (`eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0`) passes.
- Manual: click a project on `/works` → detail opens; visit `/works/personal-portfolio-website` (has liveUrl) → iframe preview; toggle to Images; visit a broken-image project (e.g. nature vector art) → gallery falls through to placeholder; visit `/works/does-not-exist` → NotFound.
