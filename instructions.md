# INSTRUCTIONS.md — Quaye Portfolio Rebuild

> Read this before touching any code. This document defines exactly how to start fresh, what to build, in what order, and what the old code leaves behind that you should ignore or delete.

---

## 1. What We're Building

A brutalist editorial portfolio for **David Quaye** — Full-Stack Developer & Designer, Accra, Ghana.

**Stack:** React 19 · TypeScript · Vite 7 · Tailwind CSS v4  
**Design:** Brutalist editorial — newspaper grid, ink-on-paper warmth, no border-radius, no shadows, no gradients. See `DESIGN.md` for the full system.

**Routes:**
| Path | Page |
|---|---|
| `/` | Profile (hero, stats, intro) |
| `/projects` | Selected Work |
| `/experience` | Work History + Skills |
| `/education` | Academic + Certs |
| `/blog` | Field Notes / Writing |
| `/resume` | Inline CV + PDF download |
| `/contact` | Contact links + CTA |
| `*` | 404 |

---

## 2. What to Delete / Clear First

The original `App.tsx` used providers that no longer exist in this stack. **Clear it completely** and start from the template in `SKILL.md`.

### Remove these files / imports:
```
src/contexts/Globe3DContext.tsx     ← Three.js removed from project
src/components/LoadingOverlay.tsx   ← replaced by Suspense fallback
src/components/RouteLoadingWrapper.tsx ← not needed
```

### Remove these packages (already done in package.json):
```
three, @types/three         ← no 3D
docx, file-saver            ← no document export
react-markdown              ← no markdown rendering
react-hook-form             ← no complex forms
styled-jsx                  ← using Tailwind instead
@vitejs/plugin-react        ← using plugin-react-swc only
@types/react-router-dom     ← types bundled in v7
```

### Keep these contexts:
```
src/contexts/SiteDataContext.tsx  ← global data (bio, projects, skills)
src/contexts/LoadingContext.tsx   ← route loading state (simplified)
```

---

## 3. Start Order — Build in This Sequence

Work through the files in this order. Each step depends on the last.

### Step 1 — CSS Tokens (no deps)
```
src/styles/reset.css
src/styles/tokens.css      ← CSS custom properties
src/styles/typography.css  ← @font-face + type utilities
src/styles/global.css      ← body, noise texture, .page container
```

### Step 2 — Tailwind Config
Add `@theme` block to CSS entry point registering all design tokens as Tailwind utilities. See `DESIGN.md § 2`.

### Step 3 — Hooks
```
src/hooks/useReveal.ts     ← IntersectionObserver scroll reveal
```

### Step 4 — UI Primitives
```
src/components/ui/Button.tsx
src/components/ui/TechPill.tsx
src/components/ui/StatBlock.tsx
src/components/ui/ProjectCard.tsx
src/components/ui/AvailabilityBadge.tsx
```

### Step 5 — Layout Components
```
src/components/layout/SectionHeader.tsx
src/components/layout/Masthead.tsx
src/components/layout/Ticker.tsx
src/components/layout/Footer.tsx
src/layouts/MainLayout.tsx
```

### Step 6 — App Shell
```
src/router.tsx    ← all lazy route definitions
src/App.tsx       ← providers only, no layout logic
```

### Step 7 — Pages (any order)
```
src/pages/ProfilePage.tsx
src/pages/ProjectsPage.tsx
src/pages/ExperiencePage.tsx
src/pages/EducationPage.tsx
src/pages/ContactPage.tsx
src/pages/BlogPage.tsx
src/pages/ResumePage.tsx
src/pages/NotFoundPage.tsx
```

### Step 8 — Data
```
src/contexts/SiteDataContext.tsx   ← populate with real content
```

---

## 4. New App.tsx Template

Replace the entire contents of `App.tsx` with:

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

---

## 5. New router.tsx Template

Create `src/router.tsx`:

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

## 6. Content Checklist

Fill these into `SiteDataContext` before building pages:

- [ ] Full name: David Quaye
- [ ] Role: Full-Stack Developer & Designer
- [ ] Location: Accra, Ghana
- [ ] Email: (your real email)
- [ ] GitHub: https://github.com/quayedna
- [ ] LinkedIn: (your LinkedIn URL)
- [ ] Bio paragraph (2–3 sentences)
- [ ] Projects list: name, description, stack, link, featured (bool)
- [ ] Experience list: company, role, dates, achievements
- [ ] Education list: institution, degree, year
- [ ] Skills: grouped by Frontend / Backend / Design / Infrastructure
- [ ] Blog posts (if any): title, date, excerpt, slug
- [ ] Resume PDF: place in `/public/resume.pdf`

---

## 7. Design Rules — Quick Ref

```
Colours:  paper #F4F0E6 · ink #111008 · accent #C8521A
Fonts:    Playfair Display (display) · Instrument Sans (body) · DM Mono (mono)
Borders:  2px solid ink (major) · 1px solid ink (minor)
Radius:   ZERO — always rounded-none
Shadows:  NONE — always shadow-none
Gradients: NONE — flat fills only
Accent:   Max 2–3× per screen
```

For everything else, refer to `DESIGN.md`.

---

## 8. Skill Files Reference

When using Claude Code, these skills are available:

| Skill | Use for |
|---|---|
| `quaye-portfolio` | App structure, routing, contexts, CSS tokens |
| `quaye-portfolio-page` | Building individual page components |
| `quaye-portfolio-component` | Building individual UI components |

In VS Code with Claude Code extension, use the `/skill` slash command to activate them.

---

## 9. Notes for Claude

- Do not re-introduce `Globe3DProvider`, `LoadingOverlay`, or `RouteLoadingWrapper`
- Do not use `styled-jsx` — Tailwind + CSS custom properties only
- Do not add `border-radius` to anything
- Do not add `box-shadow` to anything
- Tailwind v4 config lives in CSS via `@theme`, not in `tailwind.config.js`
- Only one Vite React plugin: `@vitejs/plugin-react-swc`
- `react-router-dom` v7 types are bundled — no separate `@types/react-router-dom`