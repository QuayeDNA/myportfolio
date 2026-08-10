# Works Showcase + Detail Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every project clickable and viewable on a dedicated `/works/:slug` detail page with a live iframe preview, image gallery, and typographic fallbacks — with `/works` rebuilt as the showcase index.

**Architecture:** Rebuild the existing `/works` ledger list so each row links to `/works/{slug}`. Add a `WorkDetailPage` that looks up the project with the existing `getProjectBySlug`, sets `data-mode` to the project's discipline (picking up that accent from the existing cascade), and renders a preview block (iframe ↔ image gallery toggled), title, description, tags, metadata, and external links. Broken images are handled by a new `ImageWithFallback` component; unknown slugs render the existing `NotFoundPage`.

**Tech Stack:** React 19, TypeScript, Vite, react-router-dom, Tailwind CSS v4 (utilities) + hand-written token CSS. No new dependencies. No test framework exists in this project — verification is `npm run build` (tsc typecheck) and `npm run lint` plus manual browser checks.

## Global Constraints

- **DESIGN.md rules (verbatim intent):** No cards, no icons, no gradients, no synthesized shades, no background washes. Exactly two interactions: a color shift and a font-weight shift. The thick rule (`--rule-width`) is the only structural device. Content images (screenshots/artwork) are allowed as content — never as decoration.
- **Reuse existing primitives:** `.btn`, `.ledger-row`, `.tag`, `.loading`, `.empty-state-title`, `.section-label`. Do not invent a third button variant or a third rule weight.
- **Mono marks data:** labels, index numbers, metadata, toggles use `--font-mono`; headings use `--font-display` (Archivo variable font).
- **Accent via cascade only:** set `data-mode` on the detail wrapper; never hardcode a hex.
- **All transitions are the two approved ones** (`color 200ms ease`, `font-weight 250ms ease`), gated by `prefers-reduced-motion`. No transforms, no hover lifts, no opacity fades on hover.
- **No `styled-components` removal** — it is a required peer dependency of Sanity Studio v6 (`npm run sanity:dev` breaks if deleted). This plan touches no `package.json` files.
- **Verification commands (run from repo root):** `npm run build` (runs `tsc && vite build`) and `npm run lint` (`eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0`).
- **Path alias:** `@/` maps to `src/` (used by App.tsx imports).

## File Structure

| File | Responsibility |
|---|---|
| `src/components/ImageWithFallback.tsx` (new) | Renders an `<img>`; on `onError` advances through the `images` array; when exhausted renders a `fallback` node. Owns the broken-image decision. |
| `src/tokens/works.css` (new) | Detail-page preview block styles: toggle, iframe frame, gallery, slots, placeholder. Imported from `index.css`. |
| `src/index.css` (modify) | Add `@import "./tokens/works.css";` after `snake.css`. |
| `src/pages/WorkDetailPage.tsx` (new) | Route handler for `/works/:slug`: lookup, `data-mode` wrapper, preview block + all detail sections, NotFound for unknown slugs. |
| `src/App.tsx` (modify) | Add the `/works/:slug` route. |
| `src/pages/WorksPage.tsx` (modify) | Change `Link to="#"` → `/works/{slug.current}`. |
| `src/pages/ProfilePage.tsx` (modify) | Change featured `Link to="#"` → `/works/{slug.current}`. |

Task boundaries: each task produces an independently verifiable change (component → styles → page → wiring → final verification). Each task ends with build + lint + commit.

---

### Task 1: `ImageWithFallback` component

**Files:**
- Create: `src/components/ImageWithFallback.tsx`

**Interfaces:**
- Consumes: nothing (React + types only).
- Produces: `export function ImageWithFallback({ images, alt, fallback, className }: ImageWithFallbackProps): JSX.Element` where `ImageWithFallbackProps = { images: string[]; alt: string; fallback: React.ReactNode; className?: string }`. Renders `<img src={images[index]} alt={alt} className={className}>`; advances `index` on `onError`; renders `fallback` when all images failed or the array is empty. Resets its state when the `images` prop identity changes.

- [ ] **Step 1: Create the component**

Create `src/components/ImageWithFallback.tsx` with exactly:

```tsx
import { useEffect, useState } from "react";

interface ImageWithFallbackProps {
  images: string[];
  alt: string;
  fallback: React.ReactNode;
  className?: string;
}

export function ImageWithFallback({ images, alt, fallback, className }: ImageWithFallbackProps) {
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);

  useEffect(() => {
    setIndex(0);
    setExhausted(false);
  }, [images]);

  if (images.length === 0 || exhausted) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={images[index]}
      alt={alt}
      className={className}
      onError={() => {
        if (index + 1 < images.length) {
          setIndex(index + 1);
        } else {
          setExhausted(true);
        }
      }}
    />
  );
}
```

Note: the `useEffect` resets on `images` prop identity change. In the gallery each slot passes a single-element array (`images={[img]}`), so "advance" degenerates to "exhausted → fallback"; in any future single-image consumer, passing the full array gives real advance-to-next behavior.

- [ ] **Step 2: Verify typecheck**

Run: `npm run build`
Expected: `tsc` succeeds and `vite build` completes with no errors mentioning `ImageWithFallback`.

- [ ] **Step 3: Verify lint**

Run: `npm run lint`
Expected: passes with 0 warnings (`--max-warnings 0`). Note: an empty-JSX-first-line is fine; do not add comments unless lint requires.

- [ ] **Step 4: Commit**

```bash
git add src/components/ImageWithFallback.tsx
git commit -m "feat: add ImageWithFallback with advance + placeholder fallback"
```

---

### Task 2: `works.css` preview-block styles

**Files:**
- Create: `src/tokens/works.css`
- Modify: `src/index.css` (add import line after `./tokens/snake.css`)

**Interfaces:**
- Consumes: existing tokens `--rule-width`, `--rule-width-hairline`, `--space-*`, `--font-mono`, `--font-display`, `--accent`, `--text`, `--muted-opacity`, and the `.loading`, `.tag` classes.
- Produces: classes `.work-preview`, `.work-preview-toggle`, `.work-preview-frame`, `.work-preview-iframe`, `.work-preview-gallery`, `.work-preview-slot`, `.work-preview-img`, `.work-preview-placeholder`, `.work-preview-placeholder-title`, `.work-preview-placeholder-body`. Used by Task 3's `WorkDetailPage`.

- [ ] **Step 1: Create the token file**

Create `src/tokens/works.css` with exactly:

```css
/* ============================================================
   works.css
   Detail-page preview block: iframe frame, gallery, slots, and
   the typographic placeholder. All structure comes from the rule
   and spacing tokens — the iframe and images are content, not
   decoration, so no borders-as-decoration, no shadows, no cards.
   ============================================================ */

.work-preview {
  border-top: var(--rule-width) solid var(--text);
  border-bottom: var(--rule-width) solid var(--text);
  padding: var(--space-md) 0;
}

/* Preview / Images toggle — two .btn-like mono buttons, active
   state shown by accent color + weight (the two approved
   interactions; no new hover effect). */
.work-preview-toggle {
  display: flex;
  gap: var(--space-sm);
  align-items: baseline;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-sm);
}

.work-preview-toggle button {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  letter-spacing: inherit;
  color: var(--text);
  opacity: var(--muted-opacity);
  cursor: pointer;
  transition: color 200ms ease, font-weight 250ms ease;
}

.work-preview-toggle button[data-active="true"] {
  opacity: 1;
  color: var(--accent);
  font-weight: 700;
}

.work-preview-toggle span {
  opacity: var(--muted-opacity);
}

.work-preview-iframe {
  display: block;
  width: 100%;
  height: clamp(320px, 60vh, 640px);
  border: none;
  background: var(--ground);
}

.work-preview-gallery {
  display: flex;
  flex-direction: column;
}

.work-preview-slot {
  border-bottom: var(--rule-width-hairline) solid var(--text);
  padding: var(--space-md) 0;
}

.work-preview-slot:last-child {
  border-bottom: none;
}

.work-preview-img {
  display: block;
  width: 100%;
  height: auto;
}

.work-preview-placeholder {
  padding: var(--space-xl) 0;
}

.work-preview-placeholder-title {
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(1.4rem, 4vw, 2.2rem);
  color: var(--text);
  margin: 0 0 var(--space-xs);
}

.work-preview-placeholder-body {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text);
  opacity: var(--muted-opacity);
  margin: 0;
}
```

- [ ] **Step 2: Register the import**

In `src/index.css`, after the line `@import "./tokens/snake.css";`, add:

```css
@import "./tokens/works.css";
```

- [ ] **Step 3: Verify typecheck + lint**

Run: `npm run build`
Expected: succeeds (the new import resolves; Tailwind v4 `@import` handles it).

Run: `npm run lint`
Expected: passes (CSS files are not linted by the `ts,tsx` ext filter, but confirm no build warnings).

- [ ] **Step 4: Commit**

```bash
git add src/tokens/works.css src/index.css
git commit -m "feat: add works.css preview-block styles"
```

---

### Task 3: `WorkDetailPage`

**Files:**
- Create: `src/pages/WorkDetailPage.tsx`

**Interfaces:**
- Consumes: `getProjectBySlug(slug)` from `../data` (returns `Project | undefined`); `NotFoundPage` from `./NotFoundPage`; `PageReveal` from `../components/ui/PageReveal`; `ImageWithFallback` from `../components/ImageWithFallback` (Task 1); the `.work-preview*` classes from Task 2; `.btn`, `.tag`, `.loading` classes; `useParams` from `react-router-dom`.
- Produces: `export function WorkDetailPage(): JSX.Element` — the route element for `/works/:slug`.

- [ ] **Step 1: Create the page**

Create `src/pages/WorkDetailPage.tsx` with exactly:

```tsx
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { NotFoundPage } from "./NotFoundPage";
import { getProjectBySlug } from "../data";
import type { Project } from "../types";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

function PreviewPlaceholder({ project }: { project: Project }) {
  return (
    <div className="work-preview-placeholder">
      <p className="work-preview-placeholder-title">{project.title}</p>
      <p className="work-preview-placeholder-body">No preview available.</p>
      {project.githubUrl && (
        <a
          className="btn mt-[var(--space-sm)]"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Source
        </a>
      )}
    </div>
  );
}

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [view, setView] = useState<"preview" | "images">("preview");
  const [iframeLoaded, setIframeLoaded] = useState(false);

  usePageMeta(project?.title ?? "Work");

  if (!project) {
    return <NotFoundPage />;
  }

  const label = modeLabel[project.mode] || project.mode;
  const hasLive = Boolean(project.liveUrl);
  const showIframe = hasLive && view === "preview";

  const showPreview = () => {
    setView("preview");
    setIframeLoaded(false);
  };

  const showImages = () => setView("images");

  return (
    <PageReveal title={project.title.toUpperCase()}>
      <div data-mode={project.mode}>
        <section className="pt-[var(--space-lg)]">
          <Link to="/works" className="btn">
            ← Back to works
          </Link>
        </section>

        <section className="work-preview mt-[var(--space-md)]">
          {hasLive && (
            <div className="work-preview-toggle" role="group" aria-label="Preview mode">
              <button type="button" data-active={view === "preview"} onClick={showPreview}>
                Preview
              </button>
              <span aria-hidden="true">/</span>
              <button type="button" data-active={view === "images"} onClick={showImages}>
                Images
              </button>
            </div>
          )}

          {showIframe ? (
            <div className="work-preview-frame">
              {!iframeLoaded && <p className="loading">Loading preview…</p>}
              <iframe
                className="work-preview-iframe"
                src={project.liveUrl}
                title={`${project.title} live preview`}
                loading="lazy"
                onLoad={() => setIframeLoaded(true)}
              />
            </div>
          ) : project.images.length > 0 ? (
            <div className="work-preview-gallery">
              {project.images.map((img, i) => (
                <div key={img} className="work-preview-slot">
                  <ImageWithFallback
                    images={[img]}
                    alt={project.title}
                    className="work-preview-img"
                    fallback={
                      i === 0 ? (
                        <PreviewPlaceholder project={project} />
                      ) : (
                        <span className="tag">image unavailable</span>
                      )
                    }
                  />
                </div>
              ))}
            </div>
          ) : (
            <PreviewPlaceholder project={project} />
          )}
        </section>

        <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
          <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(1.6rem,5vw,3.2rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
            {project.title}
          </h1>
          <p className="font-display text-[clamp(1rem,2vw,1.15rem)] leading-[1.6] text-text opacity-[var(--muted-opacity)] mt-[var(--space-md)]">
            {project.description}
          </p>
        </section>

        {project.technologies.length > 0 && (
          <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        <p className="font-mono text-[0.75rem] text-text opacity-[var(--muted-opacity)] mt-[var(--space-md)] uppercase tracking-[0.08em]">
          {[project.year, project.status, label].filter(Boolean).join(" · ")}
        </p>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-md)]">
            {project.liveUrl && (
              <a className="btn" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit live site
              </a>
            )}
            {project.githubUrl && (
              <a className="btn" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                Source
              </a>
            )}
          </div>
        )}

        <div className="mt-[var(--space-xl)] pt-[var(--space-md)] border-t-[var(--rule-width)] border-text">
          <Link to="/works" className="btn">
            ← Back to works
          </Link>
        </div>
      </div>
    </PageReveal>
  );
}
```

- [ ] **Step 2: Verify typecheck**

Run: `npm run build`
Expected: `tsc` succeeds. It is not wired to a route yet, so the page is only typechecked (unused-import errors will surface here).

- [ ] **Step 3: Verify lint**

Run: `npm run lint`
Expected: passes with 0 warnings.

- [ ] **Step 4: Commit**

```bash
git add src/pages/WorkDetailPage.tsx
git commit -m "feat: add WorkDetailPage with preview, gallery, and fallbacks"
```

---

### Task 4: Wire the route and all project links

**Files:**
- Modify: `src/App.tsx` (add import + route)
- Modify: `src/pages/WorksPage.tsx` (row link)
- Modify: `src/pages/ProfilePage.tsx` (featured row link)

**Interfaces:**
- Consumes: `WorkDetailPage` from Task 3 (`@/pages/WorkDetailPage`).
- Produces: `/works/:slug` route; `WorksPage` and `ProfilePage` rows that navigate to `/works/{slug.current}`.

- [ ] **Step 1: Add the route in `App.tsx`**

Add the import after the `WorksPage` import (line 4):

```tsx
import { WorkDetailPage } from "@/pages/WorkDetailPage";
```

Add the route after the `/works` route (line 25):

```tsx
<Route path="/works/:slug" element={<WorkDetailPage />} />
```

The `/works` route must stay before `/works/:slug` (it already is).

- [ ] **Step 2: Wire `WorksPage` rows**

In `src/pages/WorksPage.tsx`, change the row link (line 26) from:

```tsx
<Link key={project._id} to="#" className="no-underline">
```

to:

```tsx
<Link key={project._id} to={`/works/${project.slug.current}`} className="no-underline">
```

- [ ] **Step 3: Wire `ProfilePage` featured rows**

In `src/pages/ProfilePage.tsx`, change the featured row link (line 83) from:

```tsx
<Link key={project._id} to="#" className="no-underline">
```

to:

```tsx
<Link key={project._id} to={`/works/${project.slug.current}`} className="no-underline">
```

- [ ] **Step 4: Verify typecheck + lint**

Run: `npm run build`
Expected: `tsc` succeeds and the Vite build completes.

Run: `npm run lint`
Expected: passes with 0 warnings.

- [ ] **Step 5: Manual smoke test (dev server)**

Run: `npm run dev`
Expected, in the browser:
- `/works` lists all projects; each row is a link.
- Click a project with `liveUrl` (e.g. **Personal Portfolio Website**) → `/works/personal-portfolio-website` shows the iframe preview, `Loading preview…` label, then the site; toggle **Images** shows the gallery.
- Visit `/works/elms-exams-logistic-management-system` (no liveUrl) → gallery directly.
- Visit `/works/nature-inspired-vector-art-collection` (all local image paths are broken on disk) → first slot falls back to the typographic placeholder, remaining slots show `[ image unavailable ]`.
- Visit `/works/does-not-exist` → the NotFound page renders.
- The accent on links/buttons/hover follows the project's discipline (e.g. Graphic Design projects are orange).
- Hover weight-shift on the title; back links return to `/works`.

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/pages/WorksPage.tsx src/pages/ProfilePage.tsx
git commit -m "feat: route works to /works/:slug detail pages"
```

---

### Task 5: Final verification

**Files:**
- None (verification only).

- [ ] **Step 1: Run full build**

Run: `npm run build`
Expected: exit 0, `tsc` clean, `vite build` completes.

- [ ] **Step 2: Run full lint**

Run: `npm run lint`
Expected: exit 0, 0 warnings.

- [ ] **Step 3: Re-run manual smoke test**

Repeat Task 4 Step 5 against the production build to confirm routing works when deployed (deep-link `/works/:slug` directly — this is why the `*` catch-all ordering matters: `/works/:slug` must match before `*`, which it does since it is declared earlier in `App.tsx`).
