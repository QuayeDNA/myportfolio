# Landing Home Page — Design Spec

## Overview

Replace the ComingSoonHero placeholder on `/` with a minimal intro landing page that establishes David Quaye's identity across three disciplines. The page loads profile data from Sanity and renders one of three layout variants — Monolith (primary), Column, or Grid — with a showcase page to compare them.

## Data Source

- **Sanity document:** `profile` (`*[_type == "profile"][0]`)
- **Fields used:** `name`, `headline`, `bio` (plain-text excerpt), `modePortals[]`, `avatar?`
- **Hook:** `useSanityFetch<Profile>(profileQuery)` in `src/lib/queries.ts`
- **Types:** `Profile`, `ModePortal`, `Mode` in `src/lib/types.ts`

## Route Structure

| Route | Component | Purpose |
|---|---|---|
| `/` | `ProfilePage` → `LandingMonolith` | Production landing |
| `/landing-showcase` | `LandingShowcase` | Dev comparison of all three layouts |

## Component Tree

```
ProfilePage
└── PageReveal
    └── LandingMonolith (or LandingShowcase at /landing-showcase)
        └── fetches profile via useSanityFetch
            ├── Hero lockup (name + headline + bio excerpt)
            └── ModeCard × 3 (belt)
```

## Data Flow

1. `useSanityFetch<Profile>(profileQuery)` in each landing variant
2. Loading: show `LoaderAnim` centered
3. Error: show `Text muted` with error message
4. Success: pass `profile` data to child sections
5. Null profile: show fallback text

## Visual Design — Monolith (Primary)

### Layout
- Full viewport (`min-h-dvh`), single screen
- No scrolling (page is exactly one viewport)
- Mode cards occupy bottom ~30% as a horizontal "belt"

### Hero Lockup (top 70%)
- **Name:** `<h1>` in Teko (`font-display`), size `clamp(3.5rem, 8vw, 8rem)`, bold, `leading-[0.9]`, `tracking-tight`
- **Headline:** `<Text size="lg" muted>` — from `profile.headline`
- **Bio excerpt:** `<Text size="md" muted>` — first ~120 chars of `profile.bio` text content

### Mode Card Belt (bottom 30%)
- Three `<Link>` (React Router) cards in a horizontal row, each navigating to `/{mode}`
- Cards are `flex-1` with equal width, `border-2`, `p-6`, `bg-surface`
- On hover: border-color shifts to mode-specific accent color, card translates up `-4px`
- Inside each card:
  - **Mode badge:** `Badge variant="outline"` colored to mode (green/amber/blue)
  - **Portal title:** `<Heading level={3}>` (Teko)
  - **Portal tagline:** `<Text size="sm" muted>`
- Cards animate in via `motion.div` stagger (0.15s apart, spring up)

### Responsive
- **≥768px:** Three cards in a horizontal row
- **<768px:** Cards stack vertically; hero name scales down; viewport may expand to `min-h-dvh`

### Mode Color Mapping (applied inline via `data-mode` attribute)

| Mode | Tailwind color | CSS variable |
|---|---|---|
| `game-dev` | `emerald-400` | `--color-game-dev` |
| `graphic-design` | `amber-400` | `--color-graphic-design` |
| `software-dev` | `sky-400` | `--color-software-dev` |

## Visual Design — Column (Showcase Variant)

### Layout
- Hero section: `min-h-[60dvh]`, name + headline + full bio as `<Text>`
- Below hero: mode cards in a row (wrapping on small screens)
- Full scrolling page, natural document flow

### Hero Lockup
- Same typography as Monolith for name/headline
- Full `bio` rendered as `<Text>` (not truncated)

### Cards
- Same card design as Monolith but appear on scroll (no belt)
- Top margin `mt-16` below bio

## Visual Design — Grid (Showcase Variant)

### Layout
- Asymmetric 60/40 horizontal split in the hero row
- **Left 60%:** nothing / large decorative mode symbol or graphic
- **Right 40%:** Name stacked, headline, bio excerpt
- Below the hero row: full-width triptych of mode cards

### Hero Row
- `grid grid-cols-5` or flex with `w-3/5` + `w-2/5`
- Left cell could show a large "DNA" monogram or avatar
- Right cell: same typography

### Cards
- Full-width row below, same card design

## LandingShowcase Component

Tab switcher at top (3 tabs: Monolith, Column, Grid). Each tab renders the corresponding component. The tabs are styled as simple underlined mono labels.

## Animations

- **Entrance (all variants):** Wrapped in `PageReveal` (emergence sheet clip)
- **Mode cards (Monolith):** Stagger spring with `motion.div`:
  - `initial={{ y: 40, opacity: 0 }}`
  - `animate={{ y: 0, opacity: 1 }}`
  - `transition={{ type: "spring", stiffness: 120, damping: 20 }}`
  - Stagger delay: 0.15s between cards
- **Preference check:** Respect `prefers-reduced-motion` — skip spring animations, show all content immediately

## Accessibility

- Mode cards are `<Link>` (navigable via keyboard)
- Each card has `aria-label="Navigate to {mode} portfolio"`
- Badge and decorative elements use `aria-hidden="true"` where appropriate
- Mode colors used as accent only — not sole differentiator

## Files to Create

| File | Purpose |
|---|---|
| `src/components/landing/LandingMonolith.tsx` | Monolith layout |
| `src/components/landing/LandingColumn.tsx` | Column layout |
| `src/components/landing/LandingGrid.tsx` | Grid layout |
| `src/components/landing/LandingShowcase.tsx` | Tab switcher wrapper |
| `src/components/landing/index.ts` | Barrel exports |
| `docs/superpowers/specs/landing-home-page.md` | This file |

## Files to Modify

| File | Change |
|---|---|
| `src/pages/ProfilePage.tsx` | Replace `ComingSoonHero` with `LandingMonolith` (keep `PageReveal`) |
| `src/App.tsx` | Add route `/landing-showcase` → `LandingShowcase` |

## Build Verification

- `npx tsc --noEmit` passes
- `npm run build` succeeds
- No lint warnings for unused imports/variables
