# Portfolio Sitemap & Section Refactor — Design Spec

**Date:** 2026-09-09
**Author:** OpenCode (Muse Spark)
**Status:** Draft → awaiting user review
**Inputs:** 5 section-flow images + 1 sitemap image + `src/data` (local) + `src/tokens` + restored `DESIGN.md` (reference, not strict)
**Decisions locked via grilling:**
- Q1: Keep 3 separate domain routes under `/work/*` (not single filtered `/work`)
- Q2: No Sanity — all data is `src/data` local (`types/index.ts:132`)
- Q3: Home bio becomes teaser (full bio moves to About)
- Q4: Contact → Vercel Serverless Function + Resend
- Q5: Do NOT use image pastel colors — use established `src/tokens` system (ground/text/accent per `modes.css`)

---

## 1. Goal

Refactor portfolio IA and each page section-by-section to match the flows in the provided images, while staying inside the existing token system (`tokens/*.css`) and local data model. The work is a **refactor, not redesign** — type, space, rule (`--rule-width`), and two interactions (color shift + weight shift) remain; sections are restructured.

---

## 2. Sitemap — Before vs After

### Before (`src/App.tsx:27-34`)
```
/ → ProfilePage (Home + full bio + disciplines + featured ledger + footer)
/works → WorksPage (all projects, filter by mode via state)
/works/:slug → WorkDetailPage
/about → AboutPage (timeline + toolkit + foundation)
/software-dev → SoftwareDevPage
/graphic-design → GraphicDesignPage
/game-dev → GameDevPage
/contact → ContactPage
/design-system → DesignSystemPage (dev only)
/education, /experience, /projects, /resume, /blog → legacy nav items (navigation.ts:3-11)
```

### After (per sitemap image: `Home → About|Work|Contact → Software/Game/Design → Project detail`)
```
/ → Home                 Hero + intro  (Image 3 lavender)
/about → About           Intro → Skills & stack → Process → Timeline since 2014 → CTA  (Image 2 pink)
/work → Work Hub         Intro copy → 3 practice cards → counts                    (new, parent of domains)
/work/software-dev → Software Dev   Intro + Project grid (filtered by domain) → CTA (Image 5 mint variant)
/work/game-dev → Game Dev           same as above, data-mode="game-dev"
/work/graphic-design → Graphic Design  same, data-mode="graphic-design"
/work/:slug → Project Detail  Header (Title, role, tools, year) → Context → Process → Outcome → Next project (Image 4 peach)
/contact → Contact       Intro line → Contact form → Direct info → Social links (Image 1 beige)
/design-system → unchanged (noindex)
```

**Redirects (keep SEO):**
- `/software-dev` → `/work/software-dev` (301)
- `/game-dev` → `/work/game-dev` (301)
- `/graphic-design` → `/work/graphic-design` (301)
- `/works` → `/work` (301) + `/works/:slug` → `/work/:slug` (301)

**Nav (`src/data/navigation.ts`):** Replace `profile/education/experience/projects/resume/blog` with `Home, About, Work, Contact` as primary. Work has sub-nav (dropdown or second row) for the 3 domains. Keep `Design System` only in footer/dev.

---

## 3. Page Section Specs (image-mapped)

### 3.1 Home `/` — Image 3 (lavender)
**Current:** `src/pages/ProfilePage.tsx:35-112` — HeroSnake + full Bio + Disciplines grid + Featured work ledger (multiple) + minimal footer.

**Refactored (5 sections, in order):**

| # | Section | Spec | Tokens / Component |
|---|---------|------|-------------------|
| 1 | **Hero: Name, tagline, reel** | Keep `HeroSnake` (`components/HeroGrid/HeroSnake`). Add `reel` prop (optional video embed, fallback to portraitUrl). Tagline = `profile.headline` (`Full-Stack Developer / Game Developer & Graphic Designer`). Full viewport height, L-shaped wall pattern stays. | `profile.css`, `snake.css`, `base.css` vars. `data-mode` not set (base skin). |
| 2 | **Practice teasers: Software, game dev, design cards** | Refactor `discipline-grid` (`ProfilePage.tsx:59`). Each card: index 01-03, title, tagline, project count (`getProjects(mode).length`), arrow. Link to `/work/{mode}`. Use `ledger-row`-like weight shift on title, not card background. | `ledger.css` patterns, `modes.css` accent on hover per `data-mode` on cell. |
| 3 | **Featured project: One flagship case study** | Change from `getFeaturedProjects()` list to `getFeaturedProject()` — single most recent `featured:true` (order 1). Layout: large `.plate` (graphic-design rider) or ledger-hero: previewImage left, title + tagline + 3 tags right, `View case study → /work/{slug}` as `.btn-primary`. | `ledger.css` + `riders/graphic-design.css` `.plate` if needed. |
| 4 | **About teaser: Short bio + photo** | **NEW.** Extract from current Bio section. 2-col: left 2-sentence excerpt from `profile.bio` (first block truncated), photo (`profile.portraitUrl`), right `More about me → /about` link. Removes duplication with About page. | `base.css` spacing, `profile.css`. |
| 5 | **Footer CTA: Contact + socials** | Expand `footer` (`ProfilePage.tsx:107`) to include `socialLinks`, email, location, and `Let's talk → /contact` as `.btn`. Keep rule divider. | `themes.css` ground/text, `buttons.css`. |

**Data:** No schema change. Add `profile.reelUrl?: string` optional to `types/index.ts:21` if reel needed.

### 3.2 Work Hub `/work` — Sitemap parent
**NEW page.** Not in images as standalone but implied by sitemap as "3 practice areas".

- **Intro copy:** "Framing the three practices" — 1-2 sentences (from `services.ts` or `profile.modePortals.*.portalTagline` combined).
- **Domain cards:** 3 cards (Software dev — Web, mobile, tools / Game dev — Godot projects / Design — Graphic + UI work) linking to `/work/{mode}`. Each shows count badge via `getProjects(mode).length`.
- **Case study CTA:** Optional "Browse all → /work/software-dev" fallback.

**Component:** `src/pages/WorkHubPage.tsx` (new).

### 3.3 Work Domain Pages `/work/software-dev`, `/work/game-dev`, `/work/graphic-design` — Image 5 (mint)
**Current:** `WorksPage.tsx` already has filter state (`useState mode`), plus 3 separate pages `GameDevPage.tsx`, `GraphicDesignPage.tsx`, `SoftwareDevPage.tsx` (duplicated). Consolidate.

**Refactored (4 sections, in order):**

| # | Section | Spec |
|---|---------|------|
| 1 | **Intro copy: Framing the three practices** | 1-line header per mode: e.g., Software — "Web, mobile, tools — shipped with React, Node, and Postgres." Pull from `services.ts` or `projectCategories`. |
| 2 | **Domain filter: Software / game dev / design tabs** | Reuse `.filter-row` + `.filter-tag` (`tokens/filter.css`). Tabs are links to sibling routes (`/work/software-dev` etc.), not state toggles. Active tab via `aria-current="page"` + weight 700 (nav.css pattern). No query params — keeps 3-route decision. |
| 3 | **Project grid: Filtered by domain** | `getProjects(mode)` sorted by `order`. Render as `ledger-row` list (keep existing pattern) — index, title, meta (role + year + top 3 technologies as `[ tags ]` from `states.css`). Empty state: `.empty-state-title` "Nothing here yet." |
| 4 | **Case study CTA: Click into project detail** | Each row is `<Link to={`/work/${slug}`}>`. No extra button needed — ledger row hover (weight shift) is the CTA. |

**Implementation:** Single `DomainWorkPage.tsx` component parameterized by `mode: Mode` (`types/index.ts:1`), routed 3x. Set `<main data-mode={mode}>` to activate riders. Delete old `GameDevPage`, `GraphicDesignPage`, `SoftwareDevPage` or make them re-export wrappers for redirect.

### 3.4 Project Detail `/work/:slug` — Image 4 (peach)
**Current:** `WorkDetailPage.tsx` — Header (title, meta, images), body (problem/solution/highlights/metrics/caseStudy), related projects.

**Refactored (5 sections, in order):**

| # | Section | Spec | Data mapping (`types/index.ts:132`) |
|---|---------|------|-------------------------------------|
| 1 | **Header: Title, role, tools, year** | Mono label row: `client • role • year` + `platform` + `technologies` as `[ tags ]`. Title as Hero size (`clamp(2.5rem, 8vw, 5.5rem)`). Status badge (`ProjectStatus`). | `title, role, client, year, duration, status, technologies, platform, previewImage` |
| 2 | **Context: The problem or brief** | `problem` field + `description`. Full-width text, max 65ch. | `problem, description` |
| 3 | **Process: Approach, decisions, iterations** | `solution` + `highlights` as mono list + `caseStudy` sections where `heading` matches Process-like headings. Images carousel: `images` + `clientSites[].previewImage` via existing `PreviewFrame`. | `solution, highlights, caseStudy, images, clientSites` |
| 4 | **Outcome: Results, learnings, visuals** | `metrics` as ledger-style metric row (`value` large, `label` mono) + gallery (`images` remainder) + `shortDescription` as pull-quote. | `metrics, shortDescription, images` |
| 5 | **Next project: Continue browsing** | Single "Next project" (next in `getProjects(mode)` circular) + "Back to /work/{mode}" link. Replace prev/next dual nav. | `relatedSlugs` fallback to mode-sibling. |

**Add sticky ToC:** Anchor links to Context/Process/Outcome (optional, mono + rule).

**No schema change required** — all fields already exist in `types/index.ts:132-196`. Ensure optional fields degrade gracefully (hide section if empty).

### 3.5 About `/about` — Image 2 (pink)
**Current:** `AboutPage.tsx` — 7 sections with artefacts (02-07): blurb, education, experience, skills etc. Not aligned to flow.

**Refactored (5 sections, in order):**

| # | Section | Spec | Source |
|---|---------|------|--------|
| 1 | **Intro: Who I am, in one line** | `profile.name` + one-line Who I am (headline truncated). Larger display type. | `profile.ts:8-15` |
| 2 | **Skills & stack: Tools across all three domains** | 3-col grid: Software Dev / Graphic Design / Game Dev columns, each `getSkills(mode)` or `skills.ts`. Tags as `[ bracket ]` from `states.css:tag`. No proficiency bars. | `skills.ts`, `types/index.ts:212` |
| 3 | **Process: How I approach work** | **NEW.** 3 steps: Discover → Build → Ship (or from existing services). Mono labels + short copy, divider rule between. | `services.ts` |
| 4 | **Timeline: Roles, milestones, since 2014** | Merge `experience` + `education` sorted by `startDate` ascending, vertical line with year markers. Use `experience.ts` + `education.ts`. Since 2014 is earliest `education.startDate` or `experience`. Keep `experience.highlights` as meta. | `experience.ts`, `education.ts` |
| 5 | **CTA: See the work** | `.btn-primary` → `/work`. Mono sublabel "Selected projects across three practices". | `buttons.css` |

Remove duplicate Bio Connect section — that moves to Contact.

### 3.6 Contact `/contact` — Image 1 (beige)
**Current:** `ContactPage.tsx` — basic form (likely).

**Refactored (4 sections, in order):**

| # | Section | Spec |
|---|---------|------|
| 1 | **Intro line: Short invite to reach out** | 1-line: "Have something to build? Let's talk." + expected response time. |
| 2 | **Contact form: Name, email, message** | `forms.css`: `.field` / `.field-input` / `.field-textarea` with hairline rule focus. Fields: name (required), email (required, type email), message (textarea, required, min 20). Add `subject` honeypot hidden field. Submit → Vercel Function `POST /api/contact` → Resend. States: `.loading` (opacity pulse) + `.alert` (success/error) from `states.css`. Use `react-hook-form` + `zod` (already in clientSites tech stack). |
| 3 | **Direct info: Email + phone** | `contactInfo.email` + `contactInfo.phone` from `profile.ts:42`, each as `mailto:` / `tel:` with mono label. |
| 4 | **Social links: GitHub, portfolio, etc.** | `profile.socialLinks` as mono uppercase links with `hover:text-[var(--accent)]`. No icons (per DESIGN.md anti-pattern). |

**Backend:** `api/contact.ts` (Vercel Serverless) — validates with Zod, calls Resend API (key via `RESEND_API_KEY` env), rate limit via simple in-memory or Vercel KV if needed. Fallback: if env missing, log and show alert.

---

## 4. Routing & Navigation Changes

**`src/App.tsx` (new routes):**
```tsx
<Route path="/" element={<ProfilePage />} /> // Home refactored
<Route path="/about" element={<AboutPage />} /> // refactored
<Route path="/work" element={<WorkHubPage />} /> // NEW
<Route path="/work/software-dev" element={<DomainWorkPage mode="software-dev" />} />
<Route path="/work/game-dev" element={<DomainWorkPage mode="game-dev" />} />
<Route path="/work/graphic-design" element={<DomainWorkPage mode="graphic-design" />} />
<Route path="/work/:slug" element={<WorkDetailPage />} /> // was /works/:slug
// Redirects
<Route path="/works" element={<Navigate to="/work" replace />} />
<Route path="/works/:slug" element={<Navigate to={`/work/${params.slug}`} replace />} />
<Route path="/software-dev" element={<Navigate to="/work/software-dev" replace />} />
<Route path="/game-dev" element={<Navigate to="/work/game-dev" replace />} />
<Route path="/graphic-design" element={<Navigate to="/work/graphic-design" replace />} />
```

**`src/data/navigation.ts`:** Replace legacy items with:
```ts
{ id: "home", label: "Home", path: "/", tooltip: "Home" },
{ id: "about", label: "About", path: "/about", tooltip: "About" },
{ id: "work", label: "Work", path: "/work", tooltip: "Work" }, // with children: software-dev, game-dev, graphic-design
{ id: "contact", label: "Contact", path: "/contact", tooltip: "Contact" },
```
Work children stored as `children?: NavItem[]` or separate export.

---

## 5. Data Model — No Migration Needed

All required fields already exist (`types/index.ts:132-196`):
- `role, client, year, duration, status, technologies, platform, previewImage, images, problem, solution, highlights, metrics, caseStudy, clientSites`
- `profile.bio, modePortals, socialLinks, portraitUrl`
- `skills.modes, experience, education`

**One optional addition:**
- `profile.reelUrl?: string` for Home Hero reel.

If any `problem/solution/metrics` missing on older projects, detail page hides that section (conditional render already in place).

---

## 6. Token & Component Compliance

**Use only existing primitives (`tokens/*.css` + `src/tokens/riders/`):**
- Color: `--ground`, `--text`, `--accent` per `themes.css` + `modes.css` (no new hex, no `color-mix`).
- Typography: `--font-display` (Archivo variable 100-900) + `--font-mono` (IBM Plex Mono). Do not add third family.
- Spacing: `--space-xs` through `--space-xl` (base.css:21).
- Rule: `--rule-width` (1px per current base.css:12, DESIGN.md says 3px — keep 1px as implemented, do not add third weight).
- Motion: `color 200ms ease` + `font-weight 250ms ease` only; `game-dev` rider `.playable` allowed via `data-mode` (riders/game-dev.css).
- Primitives: `.ledger-row`, `.ledger-title`, `.ledger-index`, `.ledger-meta` (ledger.css), `.tag` (states.css), `.field` (forms.css), `.btn` / `.btn-primary` (buttons.css), `.nav-link` (nav.css), `.filter-row/tag` (filter.css), `.plate` (riders/graphic-design.css) where needed.
- Anti-patterns remain blocked: no box-shadow, border-radius >0, gradients, icons, cards, color-mix shades, third button variant.

**New files (tiny, per primitive rule):**
- `tokens/work-hub.css` only if needed — prefer reuse of `ledger.css` + `base.css`.

---

## 7. Implementation Order (section-by-section)

1. **Routing + Nav** — create `/work` hub, migrate 3 domain routes under `/work/*`, add redirects, update `navigation.ts`.
2. **Home `/`** — refactor `ProfilePage` to 5 sections (Hero keep, Practice teasers update, Featured single, About teaser new, Footer CTA expand).
3. **Work Domain `/work/*`** — create `DomainWorkPage`, wire filter tabs as links, ledger grid, data filtering.
4. **Project Detail `/work/:slug`** — restructure `WorkDetailPage` to 5 anchored sections, header meta, metrics, next project.
5. **About `/about`** — rebuild to 5 sections, merge experience+education timeline, process new.
6. **Contact `/contact`** — rebuild to 4 sections, add `api/contact.ts` + Resend, form states.
7. **Polish** — `generate-sitemap.js` update, `vercel.json` redirects, `PageReveal` titles, contrast checks for accents.

Each step ships independently — no cross-page dependencies beyond routing.

---

## 8. Risks & Checks

- **Contrast:** Re-check 3 accents (`#4f9c66`, `#cf8a44`, `#5a8dbc` in `modes.css:16-18`) against both grounds at small mono sizes (0.7rem).
- **Empty states:** Every project list and detail section must handle missing data via `.empty-state-title` or hidden section.
- **Reduced motion:** All transitions gated by `prefers-reduced-motion` (`ledger.css:70` pattern).
- **Data locality:** No Sanity — confirm `getProjects` + `getFeaturedProjects` cover all needed queries; no async fetch.
- **Form fallback:** If `RESEND_API_KEY` not set, form shows inline alert and `mailto:` fallback.

---

## 9. Spec Self-Review

- Placeholders scanned: no TBD/TODO — all fields mapped to existing `types`.
- Consistency: 3-route IA matches sitemap image and grilling Q1; mint flow adapted as domain tabs as **links** not state filter.
- Scope: Single spec covers 6 pages but each is section-list refactor — fits one implementation plan with 7 ordered steps.
- Ambiguity: Resolved — image colors not used, local data not Sanity, Home teaser vs full bio boundary explicit.

---

**Please review this file at `docs/superpowers/specs/2026-09-09-portfolio-sitemap-refactor-design.md`. Reply with approval or changes before we invoke `writing-plans` for the implementation plan.**
