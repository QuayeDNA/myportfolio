# BentoGrid: Retoken to Brutalist Design System

## Goal

Strip all old design tokens and visual decorations from `BentoGrid.tsx` and `BentoGrid.css`. Replace with typographic placeholder content that conforms to the brutalist system in `DESIGN.md`. Maintain the grid layout (grid-template-areas) and container query responsiveness.

## Scope

Files:
- `src/components/landing/BentoGrid.tsx` — content/JSX rewrite
- `src/components/landing/BentoGrid.css` — complete CSS rewrite

No new files. No layout restructuring (grid areas stay the same).

## Cell Content (typographic placeholders)

| Area | Grid area | Content | Interaction |
|------|-----------|---------|-------------|
| Hero | `hero` | "DAVID QUAYE" (display, clamp 2–3rem, weight 300→800 hover) + mono tagline "DEVELOPER & DESIGNER" (0.75rem, uppercase, tracked) | Weight shift on hover |
| Logo | `logo` | "DNA" monogram in accent color (display, clamp 2–3rem, weight 700) | None |
| Labels | `labels` | 4 mono labels in 2x2 grid: DEV, DESIGN, CODE, PLAY (0.7rem, uppercase, tracked) | Color shift to accent on hover |
| Metrics | `metrics` | Numbers in display font + mono labels: 12 / EXP, 34 / PROJECTS, 56 / SKILLS. Each metric separated by the hairline rule. | None (static data display) |
| Graph | `graph` | Headline "PROFICIENCY" (mono label). Rows of text-based bars using block characters: `████░░ 80%` | None (ornamental) |
| Screen | `screen` | Terminal-style prompt: a mono `$` prompt with a fake command | None (ornamental) |
| About | `about` | Display "ABOUT" (clamp 1.5–2rem, weight 700) + body text (0.9rem, --font-display, muted) | Weight shift on heading |

## CSS Token Mapping

| Old token | New token |
|-----------|-----------|
| `--color-surface` | `--ground` |
| `--color-surface-elevated` | `--ground` (no elevated surface in this system) |
| `--color-accent` | `--accent` |
| `--color-accent-soft` | `--accent` at `--muted-opacity` (if needed) |
| `--color-border` | `--text` at `--muted-opacity` |
| `--color-border-strong` | `--text` |
| `--color-text` | `--text` |
| `--color-text-muted` | `--text` at `--muted-opacity` |
| `--stroke-sm` / `--stroke-md` | `--rule-width-hairline` / `--rule-width` |
| `--font-sans` | `--font-display` |
| `var(--color-accent)` in SVG | Remove SVG entirely |

## Visual Rules

- Cells have no background color (inherit `--ground` from body)
- Cells have no border decoration — the grid gap provides visual separation
- No SVG, no icons, no bordered boxes, no screen/monitor frames
- No `translateY` hover lift; cell hover uses the two approved interactions only (color shift + weight shift)
- The hairline rule (`--rule-width-hairline`) can divide metrics

## Responsive

Keep the `@container bento (max-width: 720px)` collapse to single column. No changes to the container query mechanism.

## Out of Scope

- No real portfolio data wired up (dummy placeholders only)
- No other page rewrites (separate phase)
