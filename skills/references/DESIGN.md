# DESIGN.md — David Quaye Portfolio
## Brutalist Editorial Design System

> **One sentence:** A newspaper-meets-studio-portfolio — raw grid structure, ink-on-paper warmth, and typographic authority that signals a designer who codes and a developer who designs.

---

## 1. Design Philosophy

This portfolio operates on three editorial principles:

1. **The layout is the design.** No decoration compensates for structure. Every border, column, and whitespace gap is a deliberate compositional decision — not a byproduct of components. Grid lines are visible and intentional.

2. **Typography carries the weight.** No gradients, glassmorphism, or illustration. Type hierarchy — display headlines, mono labels, body prose — does all the visual heavy lifting.

3. **Warmth through material.** The colour palette references aged newsprint and book paper, not screens. The result is a digital artefact that feels physical and considered.

---

## 2. Colour Tokens

All colours are defined as CSS custom properties on `:root`.

```css
:root {
  /* ── Surfaces ── */
  --color-paper:        #F4F0E6;   /* Primary background — warm newsprint */
  --color-paper-mid:    #EDE8D8;   /* Section backgrounds, stripe rows */
  --color-paper-dark:   #E2DCC8;   /* Hover states, subtle fills */
  --color-ink:          #111008;   /* Primary foreground — near-black */
  --color-ink-muted:    #444038;   /* Body text */
  --color-ink-faint:    #888070;   /* Labels, captions, secondary */

  /* ── Accent ── */
  --color-accent:       #C8521A;   /* Burnt sienna — primary accent */
  --color-accent-hover: #A03E10;   /* Darkened for hover */
  --color-accent-light: #F2D4C0;   /* Accent tints / backgrounds */

  /* ── Semantic ── */
  --color-available:    #4ADE80;   /* Availability indicator (green dot) */
  --color-border:       #111008;   /* Rule colour — always ink */
}
```

### Usage Rules

| Token | Use |
|---|---|
| `--color-paper` | Page background, card fills |
| `--color-ink` | Headings, borders, primary UI |
| `--color-ink-muted` | Body text, descriptions |
| `--color-ink-faint` | Labels, mono tags, metadata |
| `--color-accent` | CTAs, featured tags, active states, italic highlights |
| `--color-accent-light` | Accent backgrounds (never for text) |

**Rules:**
- Never use pure `#000000` or `#ffffff` — stay within the warm palette.
- Accent is used at most 2–3 times per screen. Scarcity is its power.
- Dark panels (e.g. contact CTA, hero visual) use `--color-ink` as background with `--color-paper` text.

---

## 3. Typography

### Font Stack

```css
--font-display: 'Playfair Display', Georgia, serif;
--font-body:    'Instrument Sans', 'Helvetica Neue', sans-serif;
--font-mono:    'DM Mono', 'Courier New', monospace;
```

| Role | Font | Usage |
|---|---|---|
| Display | Playfair Display | Hero headlines, project titles, section names, pull quotes |
| Body | Instrument Sans | Paragraphs, descriptions, navigation, buttons |
| Mono | DM Mono | Labels, tags, metadata, eyebrows, stat labels, nav items |

### Type Scale

```
--text-xs:    10px / 1.4  — Mono labels, captions, tags
--text-sm:    12px / 1.6  — Secondary body, skill items
--text-base:  15px / 1.75 — Primary body text
--text-lg:    18px / 1.4  — Sub-headings, project card titles
--text-xl:    24px / 1.3  — Pull quotes, section callouts
--text-2xl:   32px / 1.15 — Project feature titles
--text-3xl:   clamp(36px, 5vw, 60px) / 1.08 — Hero headline
--text-hero:  clamp(42px, 8vw, 88px) / 1.0   — Masthead / site name
```

### Rules
- **Display font** is always `font-weight: 700` or `900`. Never lighter.
- **Mono font** is always uppercase with `letter-spacing: 0.10em` or more when used as a label.
- **Body font** is `font-weight: 400` for prose, `500` for interactive labels, `600` for CTA text.
- Italic in display type (`<em>`) is reserved for the accent colour — it marks the "emotional word" in a headline.
- No underlines on headings. Underlines are only for hover states on contact links.

---

## 4. Border & Rule System

Borders are the skeleton of this design. They are never decorative — they define columns, rows, and hierarchy.

```css
--rule:      2px solid var(--color-ink);   /* Primary — section dividers, hero grid */
--rule-thin: 1px solid var(--color-ink);   /* Secondary — inner dividers, card borders */
--rule-faint: 1px solid #D4CEBC;           /* Tertiary — row separators, subtle lines */
```

### Grid Rules
- Every major section is divided by `--rule` (2px).
- Columns within a section use `--rule-thin` (1px).
- Row separators inside components (skill items, fact rows) use `--rule-faint`.
- No `border-radius` anywhere. All corners are square. This is non-negotiable.
- No `box-shadow`. Depth is created by border weight and background contrast.

---

## 5. Spacing

Based on a 4px grid. All spacing values are multiples of 4.

```
4px   — Tight internal gaps (icon + label, tag + tag)
8px   — Component internal padding
12px  — Small component gaps
16px  — Standard internal padding
20px  — Medium gaps between elements
24px  — Card padding (compact)
28px  — Section column padding
32px  — Section padding (standard)
36px  — Section padding (generous)
40px  — Section padding (hero/contact)
64px  — Between major sections (mobile only; desktop uses borders)
```

On desktop, sections are separated by `--rule` borders — not margin. On mobile, `margin-bottom: 0` and the border carries spacing visually.

---

## 6. Component Patterns

### 6.1 Masthead
```
[LOCATION · EST]           [FULL DATE]
────────────────────────────────────────
         D A V I D   Q U A Y E
     ════════════════════════════
Full-Stack Developer & Designer — Portfolio
────────────────────────────────────────
[WORK]  [SKILLS]  [ABOUT]  [CONTACT]
```
- Site name is the largest element on the page. Ego-forward. Editorial.
- Nav items are mono, uppercase, evenly spaced, with hover inversion (ink bg / paper text).
- Masthead border-bottom is `--rule`.

### 6.2 Section Header
```
§ 01  SELECTED WORK  ────────────────  RECENT PROJECTS
```
- Always full-width, `background: --color-paper-mid`.
- Section number is mono + accent colour.
- Trailing rule fills remaining space (`flex: 1, height: 1px`).
- Right label is mono, faint.

### 6.3 Project Feature Card
```
[FEATURED PROJECT]
Big Title In Display Font
Description paragraph in body text.
[Tech] [Stack] [Pills]
View Case Study →
[ Browser mockup or image ]
```
- Tag uses `background: --color-accent; color: white`.
- Tech pills: `border: 1px solid --color-ink`, no background, mono text.
- Link underline is `border-bottom: 2px solid --color-ink`, transitions to accent on hover.

### 6.4 Sidebar Project Card
```
01 ——
Big Title
TYPE · STACK
```
- Full hover state: `background: --color-paper-dark`.
- No border-radius.
- Card number is mono, faint. Title is display font.

### 6.5 Stat
```
12+
PROJECTS SHIPPED
```
- Number: display font, `font-size: 28px`, weight 900.
- Label: mono, `font-size: 9px`, uppercase, faint.
- Separated by `--rule-thin` vertical borders.

### 6.6 Ticker / Breaking Bar
```
[LATEST ▮]  ◆ Item one   ◆ Item two   ◆ Item three  →→→
```
- Background: `--color-ink`. Text: `--color-paper`.
- Label chip: `background: --color-accent`.
- Content scrolls via CSS `@keyframes` animation — no JS.
- Items prefixed with `◆` in accent colour.

### 6.7 Availability Badge
```
● Open to new projects
```
- Inline pill, `border: 1px solid rgba(green, 0.3)`, `background: rgba(green, 0.1)`.
- The dot animates with `@keyframes pulse` (opacity 1 → 0.3 → 1).
- Only used once in the hero visual.

### 6.8 Buttons

| Variant | Style |
|---|---|
| Primary | `background: --color-ink; color: --color-paper; border: 2px solid --color-ink` |
| Ghost | `background: transparent; color: --color-ink; border: 2px solid --color-ink` |
| Accent | `background: --color-accent; color: white; border: 2px solid --color-accent` |

- All buttons: mono font, uppercase, `letter-spacing: 0.10em`, `font-size: 11px`.
- No border-radius.
- Hover: Primary → accent bg. Ghost → paper-dark bg. Accent → accent-hover bg.
- No icons in buttons — use `→` text arrow suffix instead.

---

## 7. Motion & Animation

Motion is used sparingly and purposefully. No parallax, no scroll-jacking, no complex sequences.

### Scroll Reveal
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
Applied via `IntersectionObserver` with `threshold: 0.08`. Each section fades + rises once on enter.

### Ticker
```css
@keyframes ticker {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
```
Content is duplicated so the loop is seamless. Duration: `28s linear infinite`.

### Availability Pulse
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.3; }
}
```
Duration: `2s ease-in-out infinite`. Applied to the green dot only.

### Hover States
- Nav links: `background` transitions at `0.15s`.
- Project cards: `background` transitions at `0.15s`.
- Contact links: `color` + `.contact-arrow { transform: translateX(4px) }` at `0.15s`.
- Buttons: `background`, `color`, `border-color` at `0.15s`.

No easing beyond `ease` and `ease-in-out`. No spring physics. No `cubic-bezier` curves unless adding a slide-in drawer.

---

## 8. Layout System

### Breakpoints
```
Mobile:  < 768px
Tablet:  768px – 1024px
Desktop: > 1024px
```

### Page Container
```css
.page {
  max-width: 1200px;
  margin: 0 auto;
}
```
Full-bleed sections (masthead, ticker) break out of this container but keep inner content constrained.

### Grid Patterns Used

| Section | Grid |
|---|---|
| Hero | `grid-template-columns: 1fr 1fr` |
| Projects | `grid-template-columns: 2fr 1fr` |
| Skills | `grid-template-columns: repeat(4, 1fr)` |
| About | `grid-template-columns: 1fr 1fr` |
| Contact | `grid-template-columns: 1fr 1fr` |
| Stat bar | `grid-template-columns: repeat(3, 1fr)` |

On mobile, all grids collapse to `grid-template-columns: 1fr`.

---

## 9. Texture & Atmosphere

A single noise texture is applied as a fixed pseudo-element overlay at very low opacity. This prevents the design from feeling too "digital clean" and reinforces the paper material metaphor.

```css
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml, ... feTurbulence ...");
  opacity: 0.5;
  pointer-events: none;
  z-index: 9999;
}
```

The SVG filter uses `feTurbulence` with `baseFrequency: 0.9` and `numOctaves: 4`. This runs client-side with no external dependency.

No other texture, pattern, gradient, or background treatment is used anywhere.

---

## 10. Do / Don't

### Do
- Use thick 2px borders as the primary design element
- Set type large and with confidence
- Use the accent colour at most 2–3 times per screen
- Keep all corners square (no `border-radius`)
- Let whitespace breathe inside sections — padding is generous
- Write mono labels in ALL CAPS with wide letter-spacing
- Use display italic for the "emotional word" in headlines

### Don't
- Don't add gradients, shadows, glow, blur, or glassmorphism
- Don't add illustrations or icon libraries — use `→` text arrows and `◆` symbols
- Don't round corners
- Don't use Inter, Roboto, or system-ui as a display font
- Don't use more than 3 colours on any single screen section
- Don't animate more than one element at a time on scroll
- Don't add a dark mode toggle — this palette is intentionally single-mode warm

---

## 11. File Structure Reference

```
src/
├── assets/
│   └── fonts/              # Self-hosted Playfair, Instrument Sans, DM Mono (optional)
├── components/
│   ├── layout/
│   │   ├── Masthead.tsx
│   │   ├── Ticker.tsx
│   │   ├── SectionHeader.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── TechPill.tsx
│       ├── StatBlock.tsx
│       ├── ProjectCard.tsx
│       └── AvailabilityBadge.tsx
├── styles/
│   ├── tokens.css          # All CSS custom properties (this file)
│   ├── typography.css      # Font-face declarations + type scale
│   ├── reset.css           # Box-sizing, margin reset
│   └── global.css          # Body, noise texture, page container
├── hooks/
│   └── useReveal.ts        # IntersectionObserver scroll reveal hook
├── pages/
│   ├── Home.tsx
│   └── ProjectDetail.tsx   # Optional case study page
├── router.tsx
├── main.tsx
└── App.tsx
```

---

## 12. Design Tokens — Quick Reference Card

```
PAPER     #F4F0E6   Primary background
PAPER-MID #EDE8D8   Section stripe
PAPER-DRK #E2DCC8   Hover fill
INK       #111008   Borders, headings, primary UI
INK-MUT   #444038   Body text
INK-FAINT #888070   Labels, captions
ACCENT    #C8521A   CTAs, tags, highlights
AVAIL     #4ADE80   Open status dot

DISPLAY   Playfair Display 700/900
BODY      Instrument Sans 400/500/600
MONO      DM Mono 400/500

RULE      2px solid INK
RULE-THIN 1px solid INK
RULE-FAINT 1px solid #D4CEBC

RADIUS    0px — always
SHADOW    none — always
```