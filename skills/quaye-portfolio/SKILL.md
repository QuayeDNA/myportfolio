---
name: quaye-portfolio
description: >
  Master skill for David Quaye's brutalist editorial portfolio (React + TypeScript + Vite + Tailwind v4).
  Use this skill whenever the user asks to build, scaffold, or restructure the portfolio app — including
  setting up App.tsx, routing, layouts, contexts, or the overall project architecture. Also triggers when
  the user says "start fresh", "clear App.tsx", "rebuild the app", or asks about the project structure.
  This skill coordinates the full build; delegate to quaye-portfolio-page and quaye-portfolio-component
  skills for individual pages and UI components.
---

# Quaye Portfolio — Master Skill

## Project Identity

**Owner:** David Quaye — Full-Stack Developer & Designer  
**Location:** Accra, Ghana  
**Stack:** React 19 + TypeScript + Vite 7 + Tailwind CSS v4  
**Design Direction:** Brutalist Editorial — see `references/DESIGN.md`  
**Goal:** A portfolio site with pages for Profile, Education, Experience, Projects, Blog, Resume, and Contact.

Read `references/DESIGN.md` for the full design system before writing any UI code.  
Read `references/routes.md` for the page map and what each route renders.

---

## Architecture Overview

```
src/
├── styles/
│   ├── tokens.css          # CSS custom properties (colours, fonts, spacing)
│   ├── typography.css      # @font-face + type scale utilities
│   ├── reset.css           # Box-sizing, margin reset
│   └── global.css          # Body, noise texture, .page container
├── contexts/
│   ├── SiteDataContext.tsx  # Global data (bio, projects, skills, etc.)
│   └── LoadingContext.tsx   # Route transition loading state
├── layouts/
│   └── MainLayout.tsx       # Masthead + Ticker + Footer wrapper
├── components/
│   ├── layout/              # Masthead, Ticker, SectionHeader, Footer
│   └── ui/                  # Button, TechPill, StatBlock, ProjectCard, AvailabilityBadge
├── pages/                   # One file per route (see routes.md)
├── hooks/
│   └── useReveal.ts         # IntersectionObserver scroll-reveal hook
├── router.tsx               # All routes defined here
├── App.tsx                  # Providers only — no layout logic
└── main.tsx
```

---

## App.tsx — Clean Template

When the user asks to clear or rewrite App.tsx, use exactly this structure:

```tsx
import { BrowserRouter as Router } from "react-router-dom";
import { Suspense } from "react";
import { SiteDataProvider } from "./contexts/SiteDataContext";
import { LoadingProvider } from "./contexts/LoadingContext";
import { MainLayout } from "./layouts/MainLayout";
import { AppRouter } from "./router";

const PageFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-paper">
    <div
      className="w-6 h-6 border-2 border-ink border-t-accent animate-spin"
      style={{ borderRadius: 0 }}
    />
  </div>
);

function App() {
  return (
    <SiteDataProvider>
      <LoadingProvider>
        <Router>
          <MainLayout>
            <Suspense fallback={<PageFallback />}>
              <AppRouter />
            </Suspense>
          </MainLayout>
        </Router>
      </LoadingProvider>
    </SiteDataProvider>
  );
}

export default App;
```

**Removed from original App.tsx:**
- `Globe3DProvider` — Three.js removed from project (no 3D in this design)
- `LoadingOverlay` — replaced by inline `PageFallback`
- `RouteLoadingWrapper` — simplify to Suspense only
- Inline lazy imports — moved to `router.tsx`

---

## router.tsx Template

```tsx
import { Routes, Route } from "react-router-dom";
import { lazy } from "react";

const load = (page: string) =>
  import(`./pages/${page}`).then((m) => ({ default: m[page] }));

const ProfilePage    = lazy(() => load("ProfilePage"));
const EducationPage  = lazy(() => load("EducationPage"));
const ExperiencePage = lazy(() => load("ExperiencePage"));
const ProjectsPage   = lazy(() => load("ProjectsPage"));
const ContactPage    = lazy(() => load("ContactPage"));
const BlogPage       = lazy(() => load("BlogPage"));
const ResumePage     = lazy(() => load("ResumePage"));
const NotFoundPage   = lazy(() => load("NotFoundPage"));

export function AppRouter() {
  return (
    <Routes>
      <Route path="/"           element={<ProfilePage />} />
      <Route path="/education"  element={<EducationPage />} />
      <Route path="/experience" element={<ExperiencePage />} />
      <Route path="/projects"   element={<ProjectsPage />} />
      <Route path="/contact"    element={<ContactPage />} />
      <Route path="/blog"       element={<BlogPage />} />
      <Route path="/resume"     element={<ResumePage />} />
      <Route path="*"           element={<NotFoundPage />} />
    </Routes>
  );
}
```

---

## CSS Token Setup

Create `src/styles/tokens.css` with these custom properties:

```css
:root {
  /* Surfaces */
  --color-paper:       #F4F0E6;
  --color-paper-mid:   #EDE8D8;
  --color-paper-dark:  #E2DCC8;
  --color-ink:         #111008;
  --color-ink-muted:   #444038;
  --color-ink-faint:   #888070;

  /* Accent */
  --color-accent:      #C8521A;
  --color-accent-hover:#A03E10;
  --color-accent-light:#F2D4C0;

  /* Semantic */
  --color-available:   #4ADE80;

  /* Typography */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body:    'Instrument Sans', 'Helvetica Neue', sans-serif;
  --font-mono:    'DM Mono', 'Courier New', monospace;

  /* Rules */
  --rule:       2px solid #111008;
  --rule-thin:  1px solid #111008;
  --rule-faint: 1px solid #D4CEBC;
}
```

Add to `tailwind.config` (or `@theme` in Tailwind v4):

```css
@theme {
  --color-paper:       var(--color-paper);
  --color-paper-mid:   var(--color-paper-mid);
  --color-paper-dark:  var(--color-paper-dark);
  --color-ink:         var(--color-ink);
  --color-ink-muted:   var(--color-ink-muted);
  --color-ink-faint:   var(--color-ink-faint);
  --color-accent:      var(--color-accent);
  --color-accent-hover:var(--color-accent-hover);
  --color-accent-light:var(--color-accent-light);
  --color-available:   var(--color-available);

  --font-display: var(--font-display);
  --font-body:    var(--font-body);
  --font-mono:    var(--font-mono);

  --radius-none: 0px;
}
```

> ⚠️ Tailwind v4 uses `@theme` in CSS, not `tailwind.config.js`. All theme extensions go in your CSS entry file.

---

## Google Fonts Import

Add to the top of `src/styles/global.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&display=swap');
```

---

## Global Rules

- **No `border-radius`** anywhere unless explicitly stated — always `rounded-none` or `border-radius: 0`
- **No shadows** — `shadow-none` always
- **No gradients** — flat fills only
- Accent used max 2–3× per screen
- All mono labels: uppercase + `tracking-widest`

---

## Delegation Guide

| Task | Use skill |
|---|---|
| Build a full page (Profile, Projects, etc.) | `quaye-portfolio-page` |
| Build a UI component (Button, Card, etc.) | `quaye-portfolio-component` |
| Build a layout section (Hero, Skills grid) | `quaye-portfolio-section` |
| App structure, routing, contexts, tokens | This skill (master) |

---

## References

- `references/DESIGN.md` — Full design system (colours, type, spacing, components, do/don't)
- `references/routes.md` — Page map: what each route shows, its content, its editorial structure