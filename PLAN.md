# Portfolio — Build Plan

Design authority: [DESIGN.md](./DESIGN.md)

## Status Legend
- ✅ Done
- 🔄 In progress
- ⏳ Pending

---

## Phase 1 — Foundation

### 1.1 Tooling
- ✅ Install Ladle (`@ladle/react`) for component dev
- ✅ Add `design:dev` script to package.json

### 1.2 Design Tokens
- ✅ Create `src/tokens/base.css` — type, rule, spacing tokens
- ✅ Create `src/tokens/themes.css` — `--ground`/`--text` per theme
- ✅ Create `src/tokens/modes.css` — `--accent` per mode (game-dev, graphic-design, software-dev)
- ✅ Wire tokens into Tailwind v4 via `@theme` block in `index.css`
- ✅ `index.css` imports all token files

### 1.3 Mode System
- ✅ Create `src/contexts/ModeContext.tsx` — React context + provider + hook
- ✅ Provider sets `data-mode` attribute on `<html>` — all tokens react dynamically

### 1.4 Theme System
- ✅ Create `src/contexts/ThemeContext.tsx` — dark/light toggle
- ✅ Provider sets `data-theme` attribute on `<html>`

---

## Phase 2 — CSS Primitives

All primitives live in `src/tokens/`, one file per primitive, imported from `index.css`. No JS components for structure — CSS class names applied directly in markup.

### 2.1 Implemented
- ✅ `ledger.css` — `.ledger`, `.ledger-row`, `.ledger-index`, `.ledger-title`, `.ledger-meta`
- ✅ `buttons.css` — `.btn` (text/ghost), `.btn-primary` (inverted block)
- ✅ `forms.css` — `.field`, `.field-label`, `.field-input`, `.field-textarea`, `.field-error`
- ✅ `nav.css` — `.nav`, `.nav-mark`, `.nav-links`, `.nav-link`
- ✅ `states.css` — `.tag`, `.alert`, `.alert-label`, `.alert-message`, `.loading`, `.empty-state`

### 2.2 Ladle Stories
- ⏳ Co-located `.stories.tsx` for each primitive

---

## Phase 3 — Pages

### 3.1 Profile / Home
- ⏳ Replace old BentoGrid with ledger-row list of disciplines/projects
- ⏳ Hero section: display name + mono label in centered 900px column

### 3.2 Design System Reference
- ⏳ Rebuild `DesignSystemPage` to show new primitives only:
  - Typography scale (Archivo + IBM Plex Mono)
  - Color palette (`--ground`, `--text`, `--accent`)
  - Spacing reference
  - Each primitive with variants
- ⏳ Remove all old component references (Card, Badge, Icon, Divider, old Button variants, old Input, Select, etc.)

### 3.3 Remaining pages (Contact, About, etc.)
- ⏳ Each page uses ledger rows, nav, forms, tags, alerts from tokens

---

## Phase 4 — Sanity Integration

### 4.1 Client Setup
- ⏳ Install `@sanity/client`
- ⏳ Create `src/lib/sanity.ts` — configured client instance

### 4.2 Content Fetching
- ⏳ Write GROQ queries for each document type
- ⏳ Create data fetching hooks or helpers

### 4.3 Page Wiring
- ⏳ Profile page pulls from Sanity
- ⏳ Education, Experience, Projects pull from Sanity
- ⏳ Blog page pulls from Sanity
- ⏳ Resume page builds from Sanity data

---

## Phase 5 — Cleanup

### 5.1 Remove old component library
- ⏳ Remove `src/components/ui/Card.tsx`, `Badge.tsx`, `Icon.tsx`, `Divider.tsx`, old `Button.tsx`, `Input.tsx`, `Textarea.tsx`, `Select.tsx`, `Link.tsx`, `List.tsx`, `Stack.tsx`, `Heading.tsx`, `Text.tsx`
- ⏳ Remove `lucide-react` dependency from package.json
- ⏳ Remove `src/components/ui/index.ts` barrel exports for deleted components

### 5.2 Remove old page/component files
- ⏳ Remove `BentoGrid.tsx`, `BentoGrid.css`
- ⏳ Remove old `DisciplinePortfolio.tsx`
- ⏳ Remove leftover old design comments in `index.html`, `scrollbar.css`
