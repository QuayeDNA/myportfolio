# BentoGrid: Content Strip + Class Rename to Phosphor Brutalism

## Goal

Strip the Virage.AI / cycling dashboard content from `BentoGrid.tsx` and replace with generic portfolio placeholders. Rename component-specific class names to align with the app's Phosphor Brutalism design language, while keeping the `.bento` / `.cell` base prefixes.

## Scope

Files:
- `src/components/BentoGrid.tsx`
- `src/components/BentoGrid.css`

No new files. No structural changes to the grid layout (grid-template-areas stay the same).

## Class Name Mapping

| Old Class | New Class | Notes |
|---|---|---|
| `.bento-wrapper` | `.bento-wrapper` | Unchanged |
| `.bento` | `.bento` | Unchanged |
| `.cell` | `.cell` | Unchanged |
| `.cell-cycling` | `.cell-hero` | Hero identity card |
| `.cell-virage` | `.cell-logo` | Brand wordmark |
| `.cell-icons` | `.cell-labels` | Label quad |
| `.cell-stats` | `.cell-metrics` | Metric placeholders |
| `.cell-chart` | `.cell-graph` | Data viz placeholder |
| `.cell-phone` | `.cell-screen` | Screen/monitor shape |
| `.cell-route` | `.cell-about` | About/description placeholder |

Internal element classes (`.cycling-art`, `.cycling-copy`, `.wordmark`, `.icon-glyph`, `.date-box`, `.clock-box`, `.timer-box`, `.chart-head`, `.add-btn`, `.phone-frame`, `.phone-screen`, `.phone-time`, `.phone-app-icon`, `.route-copy`, `.route-art`, `.route-brand`, `.brand-dot`) — all stripped or replaced.

## Cell Content

### `cell-hero` (was `cell-cycling`)
- Teko display heading: "DAVID QUAYE"
- Mono label: "Developer & Designer"

### `cell-logo` (was `cell-virage`)
- Stylized "DNA" text wordmark with accent color

### `cell-labels` (was `cell-icons`)
- 4 mono labels in a 2x2 grid: "DEV", "DESIGN", "CODE", "PLAY"

### `cell-metrics` (was `cell-stats`)
- 3 stat boxes: "12" / "34" / "56" with mono sub-labels ("EXP", "PROJECTS", "SKILLS")

### `cell-graph` (was `cell-chart`)
- Header: "SKILL PROFICIENCY" mono label
- Dummy inline SVG bar chart with 4 bars of varying heights

### `cell-screen` (was `cell-phone`)
- Minimal monitor/screen rectangle — `--color-surface-elevated` frame with `--color-accent-soft` screen area, no app UI

### `cell-about` (was `cell-route`)
- Teko heading: "ABOUT"
- Short lorem ipsum paragraph in Barlow (muted)

## Visual Styling

### Palette Replacement
All `oklch()` and `color-mix(in oklch, ...)` color values removed. Replace with the app's CSS custom properties:

| Token | Usage |
|---|---|
| `--color-surface` | Cell background |
| `--color-surface-elevated` | Hover/screen cell |
| `--color-accent` | Wordmark, graph accent |
| `--color-accent-soft` | Subtle fills |
| `--color-text` | Primary text |
| `--color-text-muted` | Secondary/label text |
| `--color-border-strong` | Cell borders (2px) |

### Typography
| Element | Font |
|---|---|
| Cell headings / hero name | `--font-display` (Teko) |
| Labels, stats, badges | `--font-mono` (IBM Plex Mono) |
| Descriptive text | `--font-sans` (Barlow) |

### Borders
All cells get `border: var(--stroke-md) solid var(--color-border-strong)` instead of flat-color backgrounds. This matches the brutalist aesthetic (border-2 throughout the app).

### Interaction
Keep `.cell:hover` translateY(-3px) transition. No additional animations.

## Responsive Behavior

Keep the `@container bento (max-width: 720px)` query collapsing to single column. No changes to the container query mechanism.

## Out of Scope

- No actual portfolio data wired up (placeholder only)
- No new components
- No layout restructuring
- No animation additions beyond the existing hover
