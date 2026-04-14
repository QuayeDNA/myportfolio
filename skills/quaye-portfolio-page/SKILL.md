---
name: quaye-portfolio-page
description: >
  Skill for building individual pages in David Quaye's brutalist editorial portfolio.
  Use this skill whenever the user asks to build, rewrite, or design a specific page —
  ProfilePage, EducationPage, ExperiencePage, ProjectsPage, ContactPage, BlogPage,
  ResumePage, or NotFoundPage. Also triggers for "build the home page", "create the
  projects page", "write the about section", "make the experience page", etc.
  Always read the design reference before generating any code.
---

# Quaye Portfolio — Page Skill

Build a complete page component for the brutalist editorial portfolio.

**Before writing code, read:**
- `../quaye-portfolio/references/DESIGN.md` — design system
- `../quaye-portfolio/references/routes.md` — what each page contains

---

## Page Component Template

Every page follows this structure:

```tsx
// src/pages/[PageName].tsx
import { useReveal } from "../hooks/useReveal";
import { SectionHeader } from "../components/layout/SectionHeader";

export function [PageName]() {
  const { ref, isVisible } = useReveal();

  return (
    <div className="page"> {/* max-width 1200px, mx-auto */}
      <SectionHeader number="§ 01" title="Section Name" right="LABEL" />

      <section
        ref={ref}
        className={`reveal ${isVisible ? "visible" : ""}`}
      >
        {/* page content */}
      </section>
    </div>
  );
}
```

Pages do NOT render Masthead, Ticker, or Footer — MainLayout handles those.

---

## Page-by-Page Specifications

### ProfilePage (`/`)

The editorial front page. Layout:

```
┌─────────────────────┬──────────────────┐
│ HERO LEFT           │ HERO RIGHT       │
│ Eyebrow             │ Dark panel       │
│ Big headline (em)   │ Available badge  │
│ Bio paragraph       │ "Full-Stack      │
│ [View Work] [Talk]  │  Dev & Design"   │
├────────┬────────┬───┴──────────────────┤
│ 12+    │  5yr   │    Full              │
│SHIPPED │  EXP   │    STACK             │
└────────┴────────┴──────────────────────┘
```

Headline pattern: `"Building things people actually <em>use.</em>"`  
Hero right panel: `bg-ink`, display text in `text-paper`, availability badge.

---

### ProjectsPage (`/projects`)

```
§ 01  SELECTED WORK  ────────────────  RECENT PROJECTS

┌──────────────────────────────┬──────────────┐
│ FEATURED PROJECT tag         │ 02 ——        │
│ Big Title Display Font       │ Project Name │
│ Description paragraph        │ TYPE · STACK │
│ [Tech] [Pills]               ├──────────────┤
│ View Case Study →            │ 03 ——        │
│ [Mock browser visual]        │ ...          │
└──────────────────────────────┴──────────────┘
```

Grid: `grid-template-columns: 2fr 1fr`  
Featured tag: `bg-accent text-white font-mono text-xs uppercase tracking-widest`  
Sidebar cards: hover `bg-paper-dark`, no border-radius.

---

### ExperiencePage (`/experience`)

```
§ 03  EXPERIENCE  ──────────────────  WORK HISTORY

[2022 – Present]
COMPANY NAME (display font, large)
Senior Full-Stack Developer  ← mono uppercase
• Achievement one
• Achievement two

[2020 – 2022]
PREVIOUS COMPANY
...

─── SKILLS GRID ───
Frontend │ Backend │ Design │ Infrastructure
```

Each entry has `border-left: var(--rule)` (2px ink) as the accent.  
Date range in mono faint. Company in display 700. Role in mono uppercase accent.

---

### EducationPage (`/education`)

```
§ 02  EDUCATION  ───────────────────  ACADEMIC

┌─────────────────┬────────────────────────────┐
│ 2015 – 2019     │ University of Ghana        │
│                 │ BSc Computer Science       │
│                 │ Description paragraph...   │
├─────────────────┼────────────────────────────┤
│ 2023            │ Certification Name         │
│                 │ Issuing Organisation       │
└─────────────────┴────────────────────────────┘
```

Two-column grid: `grid-template-columns: 180px 1fr`  
Year in mono faint left. Institution in display font right.

---

### ContactPage (`/contact`)

```
§ 05  GET IN TOUCH  ────────────────  CONTACT

┌──────────────────────────┬──────────────────────┐
│ Let's build              │ [dark ink panel]     │
│ something real.          │                      │
│                          │ Have a project?      │
│ Whether you have a       │ Let's make it great. │
│ project in mind...       │                      │
│                          │ [Send a message →]   │
│ email →                  │                      │
│ linkedin →               │                      │
│ github →                 │                      │
└──────────────────────────┴──────────────────────┘
```

Right panel: `bg-ink`, headline in `font-display text-paper`, accent italic em.  
Contact links: mono, `border-bottom: 1px solid #ccc`, arrow transitions on hover.  
No form — use `mailto:` link.

---

### BlogPage (`/blog`)

```
§ 06  FIELD NOTES  ─────────────────  WRITING

APR 2025  ← mono faint
Title of Article in Display Font
Short excerpt in body text... [5 min read]
[tag] [tag]
────────────────────────────────────────────

MAR 2025
Next Article Title
...
```

List format, not grid. Each post separated by `--rule-faint`.  
If no posts: italic display type "First dispatch coming soon."

---

### ResumePage (`/resume`)

```
§ 07  RÉSUMÉ  ──────────────────────  CV

[Download PDF →]  ← accent button, top right

DAVID QUAYE
Full-Stack Developer & Designer · Accra, Ghana

EXPERIENCE ──────────────────────────────────
...

EDUCATION ───────────────────────────────────
...

SKILLS ──────────────────────────────────────
...
```

Inline view (not PDF embed). Add `@media print` styles that hide nav + footer.  
Download button links to `/public/resume.pdf`.

---

### NotFoundPage (`/*`)

```
404

This page has gone to print.

The edition you're looking for doesn't exist.

← Return to front page
```

`404` in display font, size `clamp(80px, 15vw, 160px)`, weight 900.  
Back link uses `→` reversed as `←`.

---

## Reusable Hooks

### useReveal

```tsx
// src/hooks/useReveal.ts
import { useEffect, useRef, useState } from "react";

export function useReveal(threshold = 0.08) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
```

CSS for reveal (in global.css):
```css
.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.reveal.visible {
  opacity: 1;
  transform: none;
}
```

---

## Tailwind Class Quick Reference

```
bg-paper       → background: #F4F0E6
bg-paper-mid   → background: #EDE8D8
bg-paper-dark  → background: #E2DCC8
bg-ink         → background: #111008
text-ink       → color: #111008
text-ink-muted → color: #444038
text-ink-faint → color: #888070
text-accent    → color: #C8521A
text-paper     → color: #F4F0E6
font-display   → font-family: Playfair Display
font-mono      → font-family: DM Mono
rounded-none   → border-radius: 0  ← always use this
shadow-none    → box-shadow: none  ← always use this
```