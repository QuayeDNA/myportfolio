# Home Redesign — NavBar, Home, Works, About Pages

## Goal
Replace the bento-grid home page with a ledger-based Home, add a dedicated Works page showing all projects, create an About page, and redesign the NavBar to a PREVIEW.html-style inline top nav. Keep existing discipline pages as-is.

## Scope

### Files to modify
- `src/components/NavBar/NavBar.tsx` — complete rewrite: inline top nav, Skills dropdown
- `src/components/NavBar/NavBar.css` — remove floating-rail styles, add dropdown styles
- `src/layouts/MainLayout.tsx` — NavBar moves from bottom to top inside `.page` wrapper
- `src/App.tsx` — add routes for `/works`, `/about`
- `src/pages/ProfilePage.tsx` — replace BentoGrid with hero + featured works
- `src/index.css` — update body to include `.page` wrapper properly
- `src/tokens/base.css` — add `.page` and `.section-label` primitives

### Files to create
- `src/pages/WorksPage.tsx` — all-projects ledger
- `src/pages/AboutPage.tsx` — bio page

### Files to delete
- `src/components/landing/BentoGrid.tsx`
- `src/components/landing/BentoGrid.css`

### Uncoupled from this spec
- Discipline page content redesigns (future task)
- Discipline portfolio section re-theming (future task, section-level redesign)

## NavBar Redesign

Replace the floating bottom rail with a top-of-page inline nav matching PREVIEW.html:

```
[DNA-Studios —]    Work  /  About  /  Skills ▼  /  Contact  [🌙]
```

- Uses existing `.nav`, `.nav-mark`, `.nav-links`, `.nav-link` CSS primitives from `tokens/nav.css`
- Left: `.nav-mark` → "DNA-Studios —" links to `/`
- Right: `.nav-links` → Work (`/works`), About (`/about`), Skills (dropdown), Contact (`/contact`)
- `aria-current="page"` marks the active link per existing convention
- Theme toggle (sun/moon) lives at the far right of the nav links as before, but as a small mono text or iconless toggle that matches the design system — no SVG icons, use a mono label like "dark / light"

### Skills Dropdown
- Click-triggered (works on touch + hover on desktop)
- Appears below the nav link, no box-shadow, no rounded corners
- Items separated by `--rule-width-hairline` (1px)
- Mono type, same size/weight as nav links
- Items: Game Dev (`/game-dev`), Graphic Design (`/graphic-design`), Software Dev (`/software-dev`)
- Closes on click-outside or Escape
- `.nav-link[aria-current="page"]` applied to the active discipline item

## MainLayout Refactor

From:
```html
<div class="min-h-dvh flex flex-col bg-ground text-text">
  <main>{children}</main>
  <NavBar />   ← bottom
</div>
```

To:
```html
<div class="min-h-dvh bg-ground text-text">
  <div class="page">
    <NavBar />  ← top
    <main>{children}</main>
  </div>
</div>
```

The `.page` class (new primitive in `base.css`):
```css
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem var(--space-xl);
}
```

`min-h-dvh` moves to the outer div so the page always fills the viewport. The `.page` container grows with content.

## New Primitives (`base.css`)

```css
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem var(--space-xl);
}

.section-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: var(--muted-opacity);
  margin-bottom: var(--space-sm);
}
```

Both are system-level structural patterns (the 900px column and the mono section header), not one-off styles.

## Routes

| Route | Component | Nav link | Notes |
|---|---|---|---|
| `/` | ProfilePage (updated) | (nav-mark) | Hero + featured works |
| `/works` | WorksPage (new) | Work | All projects, all disciplines |
| `/about` | AboutPage (new) | About | Bio page |
| `/game-dev` | GameDevPage (existing) | Skills ► Game Dev | Unchanged |
| `/graphic-design` | GraphicDesignPage (existing) | Skills ► Graphic Design | Unchanged |
| `/software-dev` | SoftwareDevPage (existing) | Skills ► Software Dev | Unchanged |
| `/contact` | ContactPage (existing) | Contact | Unchanged |

## Home Page (`ProfilePage.tsx`)

Replace BentoGrid with:

1. **Hero section:** Name + title using the display type scale from DESIGN.md §2.2
   - Name: Archivo `clamp(2.5rem, 8vw, 5.5rem)`, weight 300 → 800 on hover
   - Title: mono `0.75rem`, uppercase, tracked `0.15em`, muted
   - Container min-height to fill visual space, content bottom-aligned or centered

2. **Featured works section:** 2-3 hardcoded `.ledger-row` entries (curated picks, swappable later)
   - Section label: "Featured work"
   - Ledger rows with index, title, meta, optional tags
   - Entries from PREVIEW.html: "Street Scene Portfolio", "MoMo Bridge"

3. **Page wrapper:** `.page` (inherited from MainLayout), uses `section { margin-top: var(--space-xl); }` between sections

No BentoGrid import. No BentoGrid.css import.

## Works Page (`WorksPage.tsx`)

- Section label: "All work"
- All projects from all disciplines rendered as `.ledger-row` items
- Data source: iterate `getProjects(mode)` for each of the three modes and merge into a single sorted list
- Each row shows: index, project title (`.ledger-title`), meta with discipline tag + technologies, optional description
- Link each row to a future project detail page or external URL (stub with `#` for now)

### Data

Need a function like `getAllProjects()` that calls `getProjects(mode)` for each mode and returns a flat array, deduplicated by `_id`. Add to data layer if missing.

## About Page (`AboutPage.tsx`)

- Minimal page: bio paragraph(s) in body copy, contact info in mono
- Uses default `.page` wrapper from MainLayout
- Sections separated by `--rule-width`

## NavBar Theme Toggle

The current SVG sun/moon icons violate the design system's no-icons rule. Replace with:
- A small `.btn` toggle showing mono text: `dark` / `light` (displays the current mode, toggles on click)
- No icons, no SVGs — just a text label that changes
- Keeps the existing `useTheme()` hook and `setTheme` logic

## Out of Scope

- Discipline page content redesigns
- Project detail pages
- Dropdown animation details (beyond what nav.css already provides)
- BentoGrid deletion is included; the directory is removed entirely

## Edge Cases

- **Skills dropdown on mobile/touch:** Click-toggle, same as desktop — no hover-only dependency
- **404 page:** Already handles unknown routes, no change needed
- **Theme toggle without icons:** Small mono text link is the minimum viable; no visual regression
- **`aria-current` on `/works`:** The "Work" nav link should have `aria-current="page"` when on `/works`
- **Nav mark `aria-current`:** The nav-mark (DNA-Studios) should NOT have `aria-current` — it's a brand mark, not a page link in the nav sense. Only the Work/About/Contact links use `aria-current`.
- **Works page with no projects:** Use the `.empty-state` primitive from `tokens/states.css`
- **Scroll behavior:** Current SmoothScroll wrapper stays; no changes to scroll mechanics
