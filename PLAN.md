# Portfolio Design System — Build Plan

## Status Legend
- ✅ Done
- 🔄 In progress
- ⏳ Pending
- 📌 Future

---

## Phase 1 — Foundation

### 1.1 Tooling
- ✅ Install Ladle (`@ladle/react`) for component dev & documentation
- ✅ Add `design:dev` script to package.json

### 1.2 Design Tokens
- ✅ Create `src/tokens/base.css` — brutalist defaults (colors, typography, spacing, borders)
- ✅ Create `src/tokens/modes.css` — three mode overrides (game-dev, graphic-design, software-dev)
- ✅ Wire tokens into Tailwind v4 via `@theme` block in `index.css`

### 1.3 Mode System
- ✅ Create `src/contexts/ModeContext.tsx` — React context + provider + hook
- ✅ Provider sets `data-mode` attribute on `<html>` — all tokens react dynamically

---

## Phase 2 — UI Primitives

### 2.1 Component Library (`src/components/ui/`)
- ✅ `Button` — solid / outline / ghost variants, size prop
- ✅ `Heading` — level 1–4, uses `--font-display`
- ✅ `Text` — body copy, muted prop, mono prop
- ✅ `Badge` — small inline label, default / accent / outline
- ✅ `Card` — bordered container, pad variant
- ✅ `Divider` — thick horizontal rule, weight prop
- ✅ `Stack` — flex layout, gap + direction props
- ✅ `Input` — text input, default / accent variants
- ✅ `Textarea` — multi-line input, default / accent variants
- ✅ `Link` — inline / underline / button variants
- ✅ `List` — bullet / numbered / divider variants
- ✅ `Icon` — Lucide icon wrapper with size prop
- ✅ `Select` — dropdown select, default / accent variants

### 2.2 Ladle Stories
- ✅ Each component has a co-located `.stories.tsx` covering all variants
- ✅ Stories accessible at `npm run design:dev`

### 2.3 Styling Pattern
- ✅ All variants driven by CSS `data-*` attribute selectors — zero JS variant maps
- ✅ `color-mix(in oklch, ...)` for hover states
- ✅ CSS custom properties for all design tokens

---

## Phase 3 — Public Showcase

### 3.1 Design System Page
- ✅ Create `src/pages/DesignSystemPage.tsx` — renders every component with all variants
- ✅ Add `/design-system` route in `App.tsx`
- ✅ Mode switcher in page header to toggle between disciplines
- ✅ Typography scale, color palette, and spacing reference

---

## Phase 4 — Sanity Integration

### 4.1 Client Setup
- 📌 Install `@sanity/client` in the app
- 📌 Create `src/lib/sanity.ts` — configured client instance

### 4.2 Content Fetching
- 📌 Write GROQ queries for each document type
- 📌 Create data fetching hooks or helpers

### 4.3 Page Wiring
- 📌 Profile page pulls from Sanity
- 📌 Education, Experience, Projects pull from Sanity
- 📌 Blog page pulls from Sanity
- 📌 Resume page builds from Sanity data

---

## Phase 5 — Cross-Project Extraction

### 5.1 Separate Package
- 📌 Extract `src/components/ui/` into `quayedna/ui` repo
- 📌 Publish as git-based npm package
- 📌 Migrate portfolio to use the package
- 📌 Document installation & usage
