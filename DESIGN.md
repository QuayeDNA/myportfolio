# DNA-Studios Design System

This document holds the decisions that are settled and the starting points that are not. It does not describe any page to build. Pages and components are built one request at a time, and each request can override anything marked Default or Open.

## How to read this document

| Tier | Meaning |
|---|---|
| **Locked** | Brand foundation. Do not change without being asked. |
| **Default** | Current starting point. Use it unless the request says otherwise. The owner can change it at any time, and a new request overrides it. |
| **Open** | Not decided. Do not decide it. Propose options or ask. |

---

## 1. Identity

**Locked facts.** Name: DNA-Studios. Disciplines: Game Development, Design, Software. Founder: David Quaye. Location: Accra, Ghana. Facts come from the data files in `src/data`.

**Open.** The brand line. An earlier draft proposed "Rooted, not bounded." The owner has not confirmed it.

**Copy.** The agent does not write site copy. Use content from the data files, or a visible placeholder that is clearly marked as a placeholder.

---

## 2. Concept: a bento launcher with three portals

### 2.1 The idea (Locked)

- The home page is a launcher: a bento grid of tiles, in the spirit of a console dashboard. Tile size signals importance.
- Game Development, Design and Software are **portals**. Each is a tile that opens its own world, with its own color, type and motion. A portal is not a recolored copy of the site.
- Other tiles carry information about the studio. Which tiles exist, how big they are, their order and their content are decided one at a time by the owner.

### 2.2 Grid (Default)

| Token | Value |
|---|---|
| Columns | 4 |
| Gap | `14px` |
| Max width | `1200px` |
| Row heights | `200px`, `200px`, `190px`, `84px` |
| Tile radius | `22px` (`18px` on mobile) |
| Tile padding | `clamp(1rem, 2vw, 1.5rem)` |

Tile sizes: hero `2×2`, tall `1×2`, wide `2×1`, square `1×1`, strip `4×1`. Add a new size only after trying the existing ones.

### 2.3 Tile anatomy (Default)

An optional label, a title, an optional one-line description, and optional artwork. A tile that goes somewhere is a link or a button.

### 2.4 Interaction (Default)

- Hover and keyboard focus lift the tile: `translateY(-6px) scale(1.02)`, `220ms`, a slight spring.
- Keyboard focus also shows a visible `3px` outline.
- When a portal tile is hovered or focused, the ambient glow behind the grid shifts to that portal's glow color over `500ms`.
- Reduced motion removes the lift and the glow transition.

### 2.5 Responsive (Default, not yet built)

Four columns on desktop, two on tablet, one on mobile. Suggested breakpoints: `1024px` and `720px`. No horizontal scroll at `320px`.

### 2.6 Not defined here

The navigation pattern, the list of info tiles, the internal layout of each portal, the footer, and any list of work. These are Open and are decided when the owner asks for them.

---

## 3. Logo (Locked)

The logo is a fixed asset. Do not redraw, trace, or approximate it.

| Property | Value |
|---|---|
| ViewBox | `11.25 13 3000 1496.6539` |
| Group transform | `matrix(11.052984,0,0,11.052984,-665.74527,-3497.3478)` |
| Path transform | `translate(-0.814453,2.0224635)` |
| Mark | Filled compound path, three subpaths |
| Blue square | `x=196.25`, `y=413`, `width=40`, `height=40`, `rx=8.956686` |
| Skeleton stroke 0 | `M179.16 403.65L146 435.57L77.06 435.57L77.06 368` |
| Skeleton stroke 1 | `M251.4 403.2L176 330.57L66 330.57` |
| Skeleton stroke 2 | `M318.48 447L318.48 405.2L243.5 333` |

`src/components/brand/monogramPaths.ts` is the single source of truth. Do not copy the path into another file by hand.

The three skeleton strokes are the centerlines of the mark. They drive the weight animation and the loaders, and must stay aligned with the filled mark.

**Lockup.** Mark, a vertical divider shape, then `DNA-Studios` in Rubik 800, one weight, tracking `-0.01em`, exactly that case. Geometry: label size `0.55 × mark height`, divider height `0.6 × mark height`, divider width `2px` at small sizes and `0.07 × mark height` at display sizes. The static and animated lockups must use the same geometry (the animated one currently uses `0.58` and `0.62`; align it to `0.55` and `0.6`).

**Rules.**
- The blue square stays blue on every surface. Do not recolor it, outline it, or add effects to the logo.
- On paper the mark and wordmark are ink. On ink they are paper.
- Do not put the studio logo inside a portal tile.
- Use a solid field behind the logo, never a busy image.
- Clearspace: at least one rendered square edge on every side. Minimum mark size `24px`; minimum wordmark width `120px`. Below `3rem` mark height, use the static mark, not the animated one.

---

## 4. Typography

### 4.1 Faces

| Face | Role | Tier |
|---|---|---|
| Rubik (variable) | Studio voice: wordmark, headings, body, UI | Locked |
| Martian Mono (variable) | Labels, data, code, and the Software portal's display voice | Locked |
| Doto | Game Development portal display, large sizes only | Locked assignment |
| Dela Gothic One | Design portal display, large sizes only | Locked assignment |

Rules:
- A portal face is used only inside its own portal's surfaces, and never for body copy, navigation or small labels.
- **Doto settings (Default):** weight 900, roundness 30. Roundness 40 at weight 800 renders as small, light dots; weight 900 with roundness 30 keeps the mass and still gives rounded-square dots.
- Software display uses Martian Mono in its wide setting. Keep labels narrower than display.

### 4.2 Type scale (Default)

| Token | Size | Weight | Line height |
|---|---|---|---|
| `--text-display` | `clamp(3.5rem, 9vw, 8rem)` | 800 | 0.92 |
| `--text-h1` | `clamp(2.5rem, 5.5vw, 5rem)` | 800 | 0.95 |
| `--text-h2` | `clamp(1.75rem, 3.5vw, 3rem)` | 700 | 1.0 |
| `--text-h3` | `clamp(1.25rem, 2vw, 1.75rem)` | 600 | 1.1 |
| `--text-body` | `clamp(1rem, 1.1vw, 1.125rem)` | 400 | 1.55 |
| `--text-small` | `0.875rem` | 400 | 1.45 |
| `--text-label` | `0.6875rem` | Martian Mono 500 | 1.2 |
| `--text-mono` | `0.8125rem` | Martian Mono 400 | 1.5 |

Reading text stays within 58 to 72 characters per line. Do not justify.

### 4.3 Label case (Open)

Early launcher explorations used uppercase Martian Mono labels. An earlier draft of this document banned uppercase labels. Decide when the first label is built.

### 4.4 Loading fonts (Locked)

Preload Rubik and Martian Mono. Load Doto and Dela Gothic One only on surfaces that use them. Use `font-display: swap`. Measure the animated wordmark after `document.fonts.ready`. Do not hide text while fonts load.

---

## 5. Color

### 5.1 Brand base (Locked)

| Token | Hex |
|---|---|
| `--brand` | `#0865f5` |
| `--ink` | `#090a0c` |
| `--paper` | `#f5f4f0` |

Brand blue is the logo square, the intro flood, the focus ring, and the loader bar. Do not use it as a general decorative color.

### 5.2 Ground (Open)

The foundation implemented in code is light (paper and ink). The launcher explorations used a dark ground with colored tiles on top. Decide when the launcher is built. Candidates:

| | Ground | Tile | Text | Muted |
|---|---|---|---|---|
| Light | `#f5f4f0` | `#e9e7e1` | `#090a0c` | `#3f424a` |
| Dark | `#0c0d12` | `#171922` | `#f1f0ea` | `#a8abbd` |

### 5.3 Portals (Default)

| Portal | Field | Ink | Accent | Glow |
|---|---|---|---|---|
| Game Development | `#8cf04a` | `#0b1507` | none | `#2f6a14` |
| Design | `#ff5fa2` | `#1a0a12` | none | `#8a2a5c` |
| Software | `#0f1c24` | `#d7e6ee` | `#4cc9ff`, rule `#1f5d73` | `#12607f` |

Use a portal's colors for its own tile and its portal, not for other portals' tiles.

### 5.4 Contrast (Locked requirement)

- Normal text 4.5:1. Large text 3:1. Focus and UI boundaries 3:1.
- Test text on the actual field it sits on.
- Do not set text below 0.6 opacity.

---

## 6. Motion

### 6.1 Logo motion (Locked)

The logo's motion is about weight. A hairline becomes a body, and a body becomes mass.

| State | Stroke width |
|---|---|
| Hairline | `3` |
| Body | `30` |
| Mass (final mark) | `44` |
| Bead (indeterminate loader) | `40` |
| Ping (square outline pulse) | `110` |

**Full lockup intro (4.2 s).** No blue square at the start. The strokes draw out from where the square will sit, thicken, and the wordmark swells in. Only at the end does the blue square appear, as the completion beat. It then grows to cover the screen as the page is revealed.

| Time (s) | Beat |
|---|---|
| 0.12, 0.20, 0.28 | Strokes draw, `0.55s`, `power2.out` |
| 0.55, 0.62, 0.69 | Strokes thicken to `44`, `0.6s`, `power3.inOut` |
| 0.40 | Mark scales `0.94` to `1`, `1.1s`, `back.out(1.7)` |
| 1.15 | Divider grows |
| 1.22 | Letters swell from light to Rubik 800, `0.5s`, stagger `0.035s` |
| 2.15 | Blue square appears, `0.28s`, `back.out(2.6)` |
| 2.20 | Square outline pings, `0.6s` |
| 2.75 | Hand-off to the expanding square |
| 2.75 to 3.6 | Square expands over the screen, `0.85s`, `power3.inOut` |
| 2.95 to 3.8 | Page opens inside the square (window style) |

**Mark-only intro (3.55 s).** With `showWordmark` off, the lockup is the mark alone. The square no longer waits for the wordmark swell. It arrives as the mark finishes its scale at `1.5s`, and the remaining beats shift earlier by `0.65s`.

| Time (s) | Beat |
|---|---|
| 1.50 | Blue square appears, `0.28s`, `back.out(2.6)` |
| 1.55 | Square outline pings, `0.6s` |
| 2.15 | Hand-off to the expanding square |
| 2.15 to 3.00 | Square expands over the screen, `0.85s`, `power3.inOut` |
| 2.30 to 3.15 | Page opens inside the square (window style) |
| 3.00 | Overlay exit begins (flood) |
| 3.55 | Intro completes |

**Reveal styles.** Window (default): the incoming page is clipped to the square and expands to fill the screen. Flood (alternate): the blue square covers the screen, then dissolves into the page. Both measure the rendered square rather than using fixed coordinates.

**Determinate loader.** The skeleton starts at hairline. Mass grows with progress, from `3` to `30`, so 50% looks half-grown. At 100% the strokes finish to `44` and the blue square stamps in with a short ping. The square is the completion signal, so no "complete" text is needed. The loader exposes `role="progressbar"` and values.

**Indeterminate loader.** The hairline skeleton stays still while beads of full weight travel the three strokes into the square, which pulses on each arrival. Loop: `1.8s`. Show a static fallback or a pause after five seconds.

### 6.2 Motion tokens (Default)

| Token | Value |
|---|---|
| `--dur-micro` | `160ms` |
| `--dur-base` | `400ms` |
| `--dur-slow` | `720ms` |
| `--dur-window` | `850ms` |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--ease-mass` | `cubic-bezier(0.65, 0, 0.35, 1)` |

### 6.3 Reduced motion, skip, session (Locked)

- Reduced motion: show the final mark and wordmark with no draw, thicken, square grow, flood or window. Fade out the intro overlay over `250ms`. Loaders show the static final mark and the progress text still updates.
- Skip the intro by pointer down, `Escape`, `Enter`, `Space`, or a visible skip button. Keep the skip control at full contrast.
- Play the intro once per session (`sessionStorage["dna.introSeen"]`). On completion or skip, unmount the overlay and move focus to `main`.

### 6.4 Everything else (Open)

Scroll motion, page transitions, hover details beyond section 2.4, ambient effects and parallax are neither decided nor banned. Specify them per element when requested. Any motion added must respect `prefers-reduced-motion`.

---

## 7. Accessibility (Locked)

- One `h1` per page. Use real landmarks and real links and buttons. Tiles are links or buttons, never clickable divs.
- A skip-to-content link is first in the tab order.
- Focus is always visible. Never remove an outline without a replacement.
- Respect `prefers-reduced-motion`. No infinite motion without a pause or a static fallback.
- Colors meet the contrast thresholds in 5.4. Do not use color alone to convey state.
- The intro overlay is a labelled region, `main` is inert while it plays, and the decorative lockup is hidden from assistive technology with a visually hidden label.
- Forms: visible labels, errors tied with `aria-describedby`, and keyboard operability.

---

## 8. Components

**Settled brand components.** `Monogram`, `Wordmark`, `AnimatedMark`, `AnimatedWordmark`, `LogoReveal`, `LogoLoader`, with geometry from `monogramPaths.ts`.

**Reveal options.** `LogoReveal` accepts `showWordmark`, default `true`. Pass `false` for the mark-only intro; the divider and label are omitted and the sequence uses the 3.55s timing.

**Everything else is built on request.** The navbar, tiles, buttons, footer, forms and each portal's internal pages have no specification yet. The owner describes what to build, one piece at a time.

---

## 9. Open decisions

- Light or dark ground for the launcher.
- Navigation pattern.
- Which info tiles exist, their sizes, order and content.
- How each portal is structured inside.
- Label case.
- Brand line and descriptive copy.
- Scroll motion, page transitions, ambient effects.
- Button shape and style.
- Route transitions beyond the intro.