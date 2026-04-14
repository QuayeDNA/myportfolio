# /portfolio-build command
# Usage: /portfolio-build [target] [name]
# Examples:
#   /portfolio-build page ProjectsPage
#   /portfolio-build component Button
#   /portfolio-build section hero
#   /portfolio-build setup
#   /portfolio-build app

You are helping build David Quaye's brutalist editorial portfolio.
The project uses React 19 + TypeScript + Vite 7 + Tailwind CSS v4.

## Your first action

Read the relevant skill and instruction files before writing any code:

```
INSTRUCTIONS.md                                    ← always read first
skills/quaye-portfolio/references/DESIGN.md        ← design system
skills/quaye-portfolio/references/routes.md        ← page specifications
```

Then based on the argument provided, read the appropriate skill:

| Argument | Skill to read |
|---|---|
| `setup` or `app` | `skills/quaye-portfolio/SKILL.md` |
| `page` | `skills/quaye-portfolio-page/SKILL.md` |
| `component` | `skills/quaye-portfolio-component/SKILL.md` |
| `section` | `skills/quaye-portfolio-page/SKILL.md` (section patterns) |

---

## Argument: `setup`

Scaffold the full project shell in order:

1. Create `src/styles/tokens.css` — all CSS custom properties
2. Create `src/styles/global.css` — body, noise texture, page container, reveal animation, ticker animation, pulse animation
3. Update `index.css` to import all style files
4. Create `src/hooks/useReveal.ts`
5. Create `src/router.tsx`
6. Rewrite `src/App.tsx` using the clean template (remove Globe3D, LoadingOverlay, RouteLoadingWrapper)
7. Create placeholder stubs for all 8 pages

---

## Argument: `app`

Rewrite `src/App.tsx` using the clean template from INSTRUCTIONS.md.
Create `src/router.tsx` with all lazy routes.
Do NOT touch any other files.

---

## Argument: `page [PageName]`

Build the full page component at `src/pages/[PageName].tsx`.

Steps:
1. Read the page spec in `skills/quaye-portfolio-page/SKILL.md`
2. Read the design system in `skills/quaye-portfolio/references/DESIGN.md`
3. Build the component using the design system, Tailwind tokens, and the page spec
4. Use `useReveal` hook for scroll animations
5. Use `SectionHeader` component for the section label
6. Ensure no `border-radius`, no shadows, no gradients

Pages: ProfilePage | EducationPage | ExperiencePage | ProjectsPage | ContactPage | BlogPage | ResumePage | NotFoundPage

---

## Argument: `component [ComponentName]`

Build a single UI component at the appropriate path:

- Layout components → `src/components/layout/[Name].tsx`
- UI primitives → `src/components/ui/[Name].tsx`
- Layouts → `src/layouts/[Name].tsx`

Steps:
1. Read `skills/quaye-portfolio-component/SKILL.md` for the component spec
2. Build the component exactly to spec
3. Export it as a named export (not default)

Components: Button | TechPill | StatBlock | ProjectCard | AvailabilityBadge | SectionHeader | Masthead | Ticker | Footer | MainLayout

---

## Argument: `section [SectionName]`

Add or update a section within an existing page.
Read the relevant page spec first. Add the section without breaking the existing component.

---

## Design Guardrails — Check Before Every File

Before saving any component, verify:

- [ ] No `rounded-*` classes (except `rounded-none`)
- [ ] No `shadow-*` classes (except `shadow-none`)
- [ ] No `bg-gradient-*` or inline gradient styles
- [ ] All colours use CSS custom property tokens (`text-ink`, `bg-paper`, `text-accent`, etc.)
- [ ] All mono labels are uppercase with `tracking-widest`
- [ ] Display font used for headlines (`font-display`)
- [ ] Body text uses `font-body`
- [ ] Buttons end with `→` text arrow, no icon library arrows
- [ ] Border weight: `border-2` for major dividers, `border` (1px) for minor

---

## File Path Reference

```
src/
├── styles/
│   ├── tokens.css
│   ├── typography.css
│   ├── reset.css
│   └── global.css
├── contexts/
│   ├── SiteDataContext.tsx
│   └── LoadingContext.tsx
├── layouts/
│   └── MainLayout.tsx
├── components/
│   ├── layout/
│   │   ├── Masthead.tsx
│   │   ├── Ticker.tsx
│   │   ├── SectionHeader.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── TechPill.tsx
│       ├── StatBlock.tsx
│       ├── ProjectCard.tsx
│       └── AvailabilityBadge.tsx
├── pages/
│   ├── ProfilePage.tsx
│   ├── ProjectsPage.tsx
│   ├── ExperiencePage.tsx
│   ├── EducationPage.tsx
│   ├── ContactPage.tsx
│   ├── BlogPage.tsx
│   ├── ResumePage.tsx
│   └── NotFoundPage.tsx
├── hooks/
│   └── useReveal.ts
├── router.tsx
├── App.tsx
└── main.tsx
```