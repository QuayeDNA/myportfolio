# AGENTS.md — David Quaye Portfolio

## Project Identity

Brutalist-editorial portfolio for **David Quaye** — a full-stack developer, game developer, and UI/UX designer. The site feels like a print newspaper/magazine translated to the web: heavy rules, serif display type, mono labels, warm paper tones, and structured editorial layouts.

**Live:** `https://quayedna-portfolio.vercel.app`  
**Built:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4

---

## Tech Stack

| Layer | Choice | Notes |
|-------|--------|-------|
| Framework | React 19 | SPA via Vite, not Next.js |
| Language | TypeScript 5.9 | Strict mode, `@/*` path alias |
| Build | Vite 7 | SWC plugin for fast transforms |
| CSS | Tailwind CSS v4 | CSS-based `@theme`, no JS config |
| Routing | react-router-dom v7 | `<BrowserRouter>` + lazy routes |
| Icons | lucide-react | Tree-shaken, manual chunks |
| Animations | CSS + custom rAF | No Framer Motion |
| Backend (optional) | Supabase | Client exists but env is unconfigured |

Unused deps (available for removal): `styled-jsx`, `react-hook-form`, `react-markdown`, `three`, `docx`, `file-saver`.

---

## Project Structure

```
myportfolio/
├── index.html                 # Entry — preloads OG tags, fonts
├── vite.config.ts             # SWC, Tailwind v4, manual chunks (vendor/ui/three), terser
├── tsconfig.json              # Strict, ES2020, @/ alias → src/*
├── vercel.json                # SPA rewrite all routes → /index.html
├── AGENTS.md                  ← you are here
├── DESIGN.md                  # Design system documentation
│
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── sitemap.xml            # Static; dynamic generator exists but disconnected
│   └── assets/
│       ├── profile.png
│       └── projects/          # 15 images — unused by active pages (dead assets)
│
├── src/
│   ├── main.tsx               # StrictMode > App
│   ├── App.tsx                # BrowserRouter > MainLayout > Suspense > AppRouter
│   ├── router.tsx             # Lazy route definitions + loading fallback
│   ├── index.css              # Imports: fonts → reset → tailwind → tokens → typography → global
│   │
│   ├── styles/
│   │   ├── tokens.css         # Design tokens (colors, fonts, type scale, rules)
│   │   ├── reset.css          # Box-sizing, antialiasing, image block, form inherit
│   │   ├── typography.css     # .display-heavy, .mono-label, .body-copy, .eyebrow, .dropcap
│   │   └── global.css         # Noise overlay, .page container, .reveal animation, keyframes
│   │
│   ├── layouts/
│   │   └── MainLayout.tsx     # Masthead > Ticker > <main> > Footer (vertical flex)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Masthead.tsx   # Date/location bar, name logo, nav links with active state
│   │   │   ├── Ticker.tsx     # Auto-scroll ticker (60s loop, ◆ bullets)
│   │   │   ├── SectionHeader.tsx  # "§ 01" + title + rule + optional right label
│   │   │   └── Footer.tsx     # Three-column: copy, DQ mark, location
│   │   ├── WordCarousel.tsx   # Vertical flip animation for hero words
│   │   └── InteractiveGrid.tsx # Canvas-based 6×6 grid with glow orb + crosshair
│   │
│   ├── pages/
│   │   ├── ProfilePage.tsx    # Hero (carousel + grid) + Intro section
│   │   ├── ProjectsPage.tsx   # Newspaper spread: index + detail panel + full archive grid
│   │   ├── ContactPage.tsx    # Contact rows + availability aside
│   │   └── RoutePlaceholder.tsx  # Stub for /education, /experience, /blog, /resume, 404
│   │
│   ├── hooks/
│   │   └── useReveal.ts       # IntersectionObserver scroll-reveal (threshold 0.08)
│   │
│   ├── data/
│   │   └── portfolioData.ts   # Single source of truth for ALL content
│   │
│   ├── types/
│   │   ├── index.ts           # Legacy types (unused — pending removal)
│   │   ├── project.ts         # Legacy types (unused — pending removal)
│   │   └── database.ts        # Supabase schema types (used by lib/supabase.ts)
│   │
│   ├── lib/
│   │   └── supabase.ts        # Conditionally configured client (null if no env)
│   │
│   └── utils/
│       ├── resumeExport.ts    # DOCX generation — functional but not connected to UI
│       └── ...                # Accessibility, sitemap — dead code
│
├── supabase/
│   ├── schema.sql             # 9 tables with RLS
│   └── seed.sql               # Seed data
│
└── src/constants/             # LEGACY — pending deletion (duplicates portfolioData.ts)
```

---

## Architecture Rules

### 1. Data Flow
- **All content comes from `src/data/portfolioData.ts`.** That file is the one source of truth. Every page, section, and component pulls from it.
- Never create a second data file. If you need new content, add it to `portfolioData.ts`.
- The Supabase client exists but is optional. If env vars are configured, it can fetch data; otherwise it returns null. For now, all data is static.

### 2. Routing
- Pages are lazy-loaded via `React.lazy()` in `src/router.tsx`.
- The `MainLayout` wraps all routes — masthead, ticker, footer are persistent.
- To add a new page:
  1. Create the file in `src/pages/`
  2. Add a lazy import in `src/router.tsx`
  3. Add the route + nav link in `src/router.tsx` and `src/data/portfolioData.ts` respectively

### 3. Styling
- **Tailwind CSS v4 only.** No CSS-in-JS, no CSS modules, no inline styles (except for dynamic values like accent colors).
- The `@theme` block in `index.css` maps CSS variables from `tokens.css` to Tailwind utilities. Use Tailwind classes everywhere — e.g., `bg-paper`, `text-ink`, `font-display`, `font-mono`, `text-xs`.
- For one-off values that depend on data (e.g., accent color per project), use inline `style` objects.
- The `.reveal` / `.visible` CSS classes handle scroll animations via the `useReveal` hook.

### 4. Imports
- **Always use relative imports.** The `@/*` path alias exists but is not used anywhere yet. If you use it, you must use it consistently.
- Order: React/third-party → components → hooks → data → types → CSS

### 5. Component Patterns
- Every component is a named function export (no `export default` except `App`).
- Props are typed inline or via `interface` at the top of the file.
- Use `useMemo`/`useCallback` for expensive computations — the codebase has `tsconfig` strict mode with `noUnusedLocals` and `noUnusedParameters`.
- Animations go in `global.css` keyframes or inline `transition` props.

### 6. Accessibility
- Every `<img>` needs `alt` text.
- Interactive elements need focus styles (`focus-visible:outline-2`).
- Use semantic HTML (`<nav>`, `<main>`, `<article>`, `<section>`).
- `aria-label` on non-text interactive elements; `aria-hidden="true"` on decorative elements.
- The ticker and carousel use `aria-live="polite"` — maintain this pattern.

---

## Design System Reference

**See `DESIGN.md` for full documentation.** Quick reference:

```
Colors:   bg-paper / bg-ink / bg-accent / text-ink / text-ink-muted / text-ink-faint
Fonts:    font-display (Playfair Display) / font-body (Instrument Sans) / font-mono (DM Mono)
Spacing:  Tailwind defaults (p-4 = 16px, gap-3 = 12px, etc.)
Borders:  border-2 border-ink (editorial rules), border-ink/20 (subtle)
```

---

## Build & Run Commands

```bash
npm run dev      # Vite dev server (default port 5173)
npm run build    # tsc + vite build (terser minification, no sourcemaps)
npm run preview  # Preview production build
npm run lint     # ESLint — .ts/.tsx, no warnings allowed
```

---

## Roadmap

### Phase 0 — Immediate Cleanup
- [ ] Delete `src/pages/old/` (8 files) and `src/layouts/old/` (1 file)
- [ ] Delete dead components from `src/components/` (~18 files: LeftSidebar, RightSidebar, ProjectCard, ProjectModal, ProjectGlobe, ATSResume, CommandPalette, ThemeSwitcher, LazyImage, ImageCarousel, DesignGalleryCard, SkillCarousel, SkillCategory, ProgressBar, ServiceCard, MetaTags, StructuredData, Skeleton, LoadingOverlay, PageLoader, Toggle3DButton, Sitemap)
- [ ] Delete old hooks from `src/hooks/` (9 files: useContactForm, useBreakpoint, useCommandPalette, useProjects, useResume, useSkills, useSiteData, useBlogPosts, useAsyncLoading, useAnalytics)
- [ ] Delete old contexts (SiteDataContext, LoadingContext, Globe3DContext)
- [ ] Delete `src/constants/` (data.ts, projectData.ts, resumeData.ts — all duplicated by portfolioData.ts)
- [ ] Delete dead utilities (`accessibility.ts`, `sitemapGenerator.ts`)
- [ ] Delete `src/types/index.ts` and `src/types/project.ts` (superseded by inline types in portfolioData.ts)
- [ ] Uninstall unused npm packages: `styled-jsx`, `@types/styled-jsx`, `react-hook-form`, `react-markdown`, `three`, `@types/three`
- [ ] Remove unused Google Fonts from `index.html:67-68` (Inter, JetBrains Mono, Space Grotesk — leftover from previous theme)
- [ ] Add `&display=swap` to the Google Fonts `@import` URL in `index.css:1`
- [ ] Change `theme-color` meta in `index.html:58` from `#059669` to `#f4f0e6` (paper color)
- [ ] Delete unused assets in `public/assets/projects/` (15 images referenced only by old code)

### Phase 1 — Consolidate Data & Architecture
- [ ] Move `WordCarousel` and `InteractiveGrid` from `src/utils/` to `src/components/`
- [ ] Update imports in `ProfilePage.tsx` to point to new locations
- [ ] Extract shared types from `portfolioData.ts` into `src/types/portfolio.ts` (Project, ProjectCategory, Orientation, Status)
- [ ] Make `footerData.copy` compute year at render time (not module level)
- [ ] Fix nested landmark elements (`<header>` in `MainLayout` wrapping Masthead's `<header>`; same for `<footer>`)
- [ ] Derive `CATEGORY_ACCENT` and `PROJECT_PREVIEW_COLORS` maps from data instead of hardcoding in component
- [ ] Start using `@/*` path alias consistently across all imports

### Phase 2 — Responsiveness & Layout Fixes
- [ ] Collapse ProjectsPage main spread (`1fr 1fr`) to single column on mobile (`< 768px`)
- [ ] Make stats strips (`grid-cols-4`, `grid-cols-3`) responsive with `grid-cols-2` on mobile
- [ ] Increase horizontal padding on `.page` to `px-6` on tablets (currently only `px-4` at `max-width: 767px`)
- [ ] Add `skip-to-content` link at top of `MainLayout`
- [ ] Test and fix masthead nav wrapping on small phones (7 links, currently `flex-wrap`)
- [ ] Fix ProjectsPage `maxHeight: 640` and `minHeight: 560` to be responsive

### Phase 3 — Extract Inline Styles
- [ ] Replace `ProjectPreview` inline styles (~30 inline `style` props) with Tailwind classes
- [ ] Replace hardcoded accent-color inline styles with CSS custom properties where possible
- [ ] Consolidate repeated patterns (button styles, link styles) into reusable Tailwind utility classes or component abstractions

### Phase 4 — Build Remaining Pages
- [ ] **ExperiencePage** — Timeline layout, pulls from `portfolioData.ts` experience array
- [ ] **EducationPage** — Timeline + certifications, pulls from `portfolioData.ts` education + certifications
- [ ] **BlogPage** — Post list with `react-markdown` reader for full posts (only if blogPosts get content)
- [ ] **ResumePage** — Nicely formatted resume view with DOCX download button (wire `resumeExport.ts`)
- [ ] **NotFoundPage** — Custom 404 with the brutalist editorial style (not RoutePlaceholder)

### Phase 5 — Polish & Performance
- [ ] Verify Google Fonts loading strategy (preload, swap, subset)
- [ ] Audit bundle size with `vite build --report`
- [ ] Add meta tags management (dynamic OG image per page)
- [ ] Set up proper sitemap generation in build pipeline
- [ ] Add structured data (JSON-LD) for SEO

---

## Known Issues

- `InteractiveGrid` sets `cursor: none` on desktop but touch devices get no cursor indicator
- `resumeExport.ts` has `file-saver` import commented out — uses a manual download link instead
- `noUnusedLocals: true` in tsconfig means you'll get compiler errors if you leave unused variables — keep imports clean
- `noUnusedParameters: true` means function params you don't use must be prefixed with `_` or removed
- The `RoutePlaceholder` currently handles 5 routes including 404 — when building real pages, don't forget the `*` catch-all
