# DESIGN.md — Editorial-Brutalist Design System

## Brand Overview

David Quaye's portfolio uses a **brutalist-editorial** visual language — the aesthetic of a well-designed print newspaper or literary magazine translated to the web. It's warm, structured, typographically rich, and unapologetically physical.

**Keywords:** editorial, warm, structured, typographic, monochrome + rust, heavy rules, print-like, considered.

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-paper` | `#f4f0e6` | Page background, light surfaces |
| `--color-paper-mid` | `#ede8d8` | Muted surface (SectionHeader) |
| `--color-paper-dark` | `#e2dcc8` | Hover state, subtle borders |
| `--color-ink` | `#111008` | Primary text, borders, dark bg |
| `--color-ink-muted` | `#444038` | Body text (readability) |
| `--color-ink-faint` | `#888070` | Metadata, captions, labels |
| `--color-accent` | `#c8521a` | Rust accent — CTAs, highlights |
| `--color-accent-hover` | `#a03e10` | Accent hover state |
| `--color-accent-light` | `#f2d4c0` | Accent tint (subtle bg) |
| `--color-available` | `#4ade80` | Status green (available dot) |
| `--color-border` | `#111008` | Same as ink (for rules) |

**Rule of thumb:** The palette is intentionally restrained. Color comes from the rust accent — use it sparingly for maximum impact. Never use more than one accent color per view.

---

## Typography

### Font Stack

| Role | Font | Fallback | Weight Used |
|------|------|----------|-------------|
| Display | Playfair Display | Georgia, serif | 700 (bold), 900 (black) |
| Body | Instrument Sans | Helvetica Neue, sans-serif | 400 (regular), 500 (medium), 600 (semibold) |
| Mono | DM Mono | Courier New, monospace | 400 (regular), 500 (medium) |

### Type Scale

| Token | Size | Leading | Usage |
|-------|------|---------|-------|
| `--text-xs` | 10px | 1.4 | Mono labels, metadata, badges |
| `--text-sm` | 12px | 1.6 | Small body, stats, stack pills |
| `--text-base` | 15px | 1.75 | Body text (paragraphs) |
| `--text-lg` | 18px | 1.4 | Section titles, intro quotes |
| `--text-xl` | 24px | 1.3 | Subheadings |
| `--text-2xl` | 32px | 1.15 | Major headings |
| `--text-3xl` | clamp(36px, 5vw, 60px) | 1.08 | Hero headline, page titles |
| `--text-hero` | clamp(42px, 8vw, 88px) | 1 | Masthead name, large hero text |

### CSS Classes

| Class | Purpose |
|-------|---------|
| `.display-heavy` | Font weight 900 on display type |
| `.mono-label` | Uppercase mono text, 0.1em tracking, 10px |
| `.body-copy` | Standard body paragraph styling |
| `.eyebrow` | Faint mono uppercase label (meta text) |
| `.dropcap` | Editorial initial-letter on first paragraph |

### Text Conventions
- **Mono text is always uppercase** with tracking `0.1em–0.2em`
- **Hero headlines use display black (900)** with tight tracking `tracking-tight`
- **Body text** stays at `text-base` (15px) with relaxed leading `1.75`
- **Metadata, labels, and counters** are `font-mono text-xs text-ink-faint`

---

## Spacing & Layout

### Grid
- The site uses a **two-column editorial spread** as its primary layout pattern on large screens (`lg:grid-cols-2`)
- Columns are separated by `border-r-2 border-ink` (the "gutter rule")
- Right/left asymmetry is intentional — the heavier visual weight sits on the left

### Container
- `.page` class: `max-width: 1200px`, centered, horizontal padding `16px` on mobile
- The masthead spans full viewport width; content sits inside `.page`

### Common Spacing
```
Section padding:  p-8 / p-9 (32px–36px)
Gap between elements:  gap-3 (12px) to gap-6 (24px)
Vertical rhythm:  space-y-4 (16px between paragraphs)
Stat padding:  p-5 (20px)
```

### Border Rules
```
Heavy rule: border-2 border-ink     — section breaks, masthead, spread dividers
Thin rule:  border border-ink/20    — item separators within sections
Faint rule: border border-[#d4cebc] — subtle dividers
```

---

## Component Library

### Layout Components

| Component | File | Behavior |
|-----------|------|----------|
| `Masthead` | `layout/Masthead.tsx` | Date line + name logo + 7-link nav with active state. Sticky not applied — it scrolls with content. |
| `Ticker` | `layout/Ticker.tsx` | 60s infinite scroll loop. Label "Latest" pill in accent. `◆` bullet separator. |
| `SectionHeader` | `layout/SectionHeader.tsx` | Issue number (§ 01) + title + flex rule line + optional right label. Paper-mid background. |
| `Footer` | `layout/Footer.tsx` | Three-column symmetrical: left copy, center DQ mark (display), right location. |

### Content Components

| Component | File | Behavior |
|-----------|------|----------|
| `WordCarousel` | `components/WordCarousel.tsx` | Vertical flip animation, 2.5s cycle. Uses `aria-live="polite"`. |
| `InteractiveGrid` | `components/InteractiveGrid.tsx` | Canvas 6×6 grid with idle orb drift + hover radial glow + custom crosshair cursor. `cursor: none` on desktop. |

### Shared Patterns

**Buttons (primary):**
```
border-2 border-ink bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-paper
hover:border-accent hover:bg-accent
```

**Buttons (secondary):**
```
border-2 border-ink bg-transparent px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-ink
hover:bg-paper-dark
```

**Pills (tech stack):**
```
border border-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink bg-paper
```

**Category badges:**
```
font-mono text-[9px] uppercase tracking-[0.14em] px-2 py-0.5
background: ${accentColor}18   // 18 = ~10% opacity of accent
color: ${accentColor}
```

---

## Page Layouts

### ProfilePage
```
├── HERO
│   ├── Left: headline (WordCarousel) + bio + CTAs
│   └── Right: InteractiveGrid + stats bar (grid-cols-3)
└── INTRO
    ├── Left: pull quote + bio paragraphs (dropcap)
    └── Right: fact list (dl/dt/dd)
```

### ProjectsPage
```
├── SectionHeader (§ 02)
├── Stats strip (grid-cols-4)
├── Category tabs (horizontal scroll)
├── MAIN SPREAD (grid-cols-2)
│   ├── Left: index roll (scrollable, sticky header)
│   └── Right: detail panel (preview, stack, links, ghost number)
└── FULL ARCHIVE (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3)
```

### ContactPage
```
├── SectionHeader (§ 04)
├── Left: headline + description + ContactRows
└── Right: dark aside (ready-to-work CTA)
```

---

## Animations

| Element | Type | Duration | Technique |
|---------|------|----------|-----------|
| Scroll reveal | Fade-in + translateY | 550ms | CSS transition via `useReveal` hook + `.reveal.visible` |
| Word carousel | Vertical flip | 280ms transform + opacity | CSS cubic-bezier transition |
| Interactive grid | Canvas glow drift | Continuous rAF | `requestAnimationFrame` canvas loop |
| Ticker | Horizontal scroll | 60s linear | CSS `@keyframes ticker` + `translateX(-50%)` |
| Availability dot | Pulse opacity | 2s infinite | CSS `@keyframes pulse` |
| Project row hover | Color swap + arrow slide | 150ms | Tailwind group-hover utilities |

**Rule:** All transitions should be `duration-150` (for interactions) or `duration-200`. Scroll reveals use 550ms. Never use Framer Motion or JS animation libraries for simple CSS animations.

---

## Responsive Behavior

| Breakpoint | Width | Changes |
|------------|-------|---------|
| Default (mobile) | < 768px | Single column; `px-4` page padding; grid sections collapse |
| `md` | ≥ 768px | Tablet-safe spacing (`px-8`) |
| `lg` | ≥ 1024px | Two-column spreads activate |
| `xl` | ≥ 1280px | Max width 1200px hit, centered |

**Known responsive gaps (roadmap fixes):**
- ProjectsPage main spread stays 2-column on mobile — needs collapse
- Stats grids need `grid-cols-2` fallback
- Masthead nav wraps awkwardly on small phones

---

## Accessibility Standards

- **All images must have `alt` text**
- **Interactive elements** need `focus-visible:outline-2` with `outline-accent`
- **Decorative elements** have `aria-hidden="true"`
- **Animated content** (ticker, carousel) has `aria-live="polite"`
- **Semantic HTML:** `<nav>`, `<main>`, `<article>`, `<section>`
- **Color contrast:** ink (#111008) on paper (#f4f0e6) = ~15.4:1 contrast ratio (well above AAA)
- **Touch targets:** Buttons are min `py-3` (~12px) which is slightly under the 44px recommendation — consider larger touch targets on mobile

---

## Tailwind v4 Conventions

This project uses **Tailwind CSS v4** with the CSS-based `@theme` approach. There is no `tailwind.config.js` — all theme extensions are in `src/index.css`.

### Custom Utilities Available

```
Colors:   bg-paper, bg-paper-mid, bg-paper-dark, bg-ink, bg-accent, bg-accent-hover, bg-accent-light
          text-ink, text-ink-muted, text-ink-faint, text-available
          border-ink, border-accent
Fonts:    font-display, font-body, font-mono
Text:     text-xs (10px), text-sm (12px), text-base (15px), text-lg (18px),
          text-xl (24px), text-2xl (32px), text-3xl (clamp), text-hero (clamp)
Leading:  leading-xs (1.4) through leading-hero (1.0)
```

### Rules
- **Never use arbitrary values** if a theme token exists (e.g., `text-[15px]` should be `text-base`)
- **Arbitrary values are acceptable** for unique cases (e.g., `text-[11px]` for button labels, `text-[9px]` for small badges)
- **Dynamic colors** (accent colors tied to data) use inline `style` objects — this is the one exception to the "no inline styles" rule
- **All borders** use `border-ink` as the default border color
- **Do not use CSS-in-JS** (`styled-jsx` is in deps but unused — pending removal)
