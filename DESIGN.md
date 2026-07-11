# Typographic Ledger — Design System

A brutalist system where type and negative space are the entire structure. There
are no cards, no icons, no gradients, no synthesized shades, and exactly two
interactions used everywhere: a color shift and a font-weight shift. Every
addition to this system should be judged against that restraint, not added
around it.

---

## 1. Principles

1. **Type and space are the layout.** Hierarchy comes from size, weight, and the
   rule between sections — never from a card, a shadow, or a background panel.
2. **One interaction language.** Interactive elements respond with a color
   change (toward the mode's accent) and/or a font-weight change. No new hover
   effect gets invented per component — extend these two, don't add a third.
3. **Every color is a deliberate flat value.** No `color-mix`-synthesized
   shades, no gradients, no opacity-stacked tints beyond the single
   `--muted-opacity` value used for de-emphasis. If a component needs a new
   color, that's a decision to make explicitly, not derive automatically.
4. **The rule is the only structural device.** A single thick line
   (`--rule-width`) divides sections. It replaces borders-as-decoration,
   card outlines, and dividers-as-afterthought — there is exactly one kind of
   division in this system.
5. **Content sits directly on the ground.** No surface/elevated-surface layer.
   If something needs to look "above" something else, that's z-index and
   spacing doing the work, not a lighter background color.

---

## 2. Foundations

### 2.1 Color

Three tokens per combination of theme × mode: `--ground`, `--text`, `--accent`.
Nothing else. No `--surface`, no `--border-strong`, no glow.

| Token | Dark theme | Light theme |
|---|---|---|
| `--ground` | `#0b0b0a` | `#f0efe9` |
| `--text` | `#f0efe9` | `#0b0b0a` |

| Mode | `--accent` |
|---|---|
| `game-dev` | `#4f9c66` |
| `graphic-design` | `#cf8a44` |
| `software-dev` | `#5a8dbc` |

**Where accent is allowed to appear:** hover/focus color on text and links, the
current-page nav indicator's optional accent pairing, the one `.btn-primary`
hover fill, and error/alert labels. **Where it is never allowed:** background
washes, glows, gradients, or as a second "shade" derived via `color-mix`. If a
future component seems to need a lighter/darker version of the accent, that's
a signal to reconsider the component, not to add `--accent-soft`.

**Before shipping:** run all three accents against both ground values through
a contrast checker. They were brightened once already (see `modes.css`
comments) specifically because small mono text was close to failing AA at the
original hues — check again if hues change.

### 2.2 Typography

Two families only:

- **`--font-display`: Archivo**, loaded as a variable font across `wght
  100–900`. This is what makes the weight-shift hover interaction animate
  smoothly instead of snapping between static cuts — if Archivo is ever
  self-hosted or swapped, confirm the replacement is also variable across
  that range, or the signature interaction breaks silently.
- **`--font-mono`: IBM Plex Mono.** Every label, index number, tag, and piece
  of metadata. Mono is the system's way of marking something as "data," the
  same job an icon or badge would otherwise do.

Type scale (all Archivo unless noted):

| Role | Size | Weight (rest → hover/active) |
|---|---|---|
| Hero / page title | `clamp(2.5rem, 8vw, 5.5rem)` | 300 → 800 |
| Ledger row title | `clamp(1.6rem, 5vw, 3.2rem)` | 400 → 800 |
| Subhead | `clamp(1.1rem, 2vw, 1.5rem)` | 400 → 700 |
| Body copy | `1rem` | 400 (static, no hover) |
| Mono label / index | `0.7–0.85rem`, mono, uppercase, tracked `0.08–0.1em` | color shift only |

Never introduce a third typeface. If a component seems to need one (a code
block, say), reach for `--font-mono` before adding anything new.

### 2.3 Spacing

One scale, reused by every primitive so nothing invents its own padding:

```css
--space-xs: 0.5rem;
--space-sm: 1rem;
--space-md: 1.5rem;
--space-lg: clamp(1.5rem, 4vw, 3rem);
--space-xl: clamp(3rem, 8vw, 6rem);
```

Content lives in a single `max-width: 900px` column, centered, at every
breakpoint. That column width is itself a structural decision — don't widen it
per-page; if something needs more room, that's a sign it doesn't belong in
this content system (a data table or gallery might legitimately break out of
it — treat that as a deliberate, rare exception, not a default).

### 2.4 The rule

`--rule-width` (3px) is the only divider in the entire system.
`--rule-width-hairline` (1px) exists solely for form fields, where a full 3px
line under every input would be too heavy for something that isn't a section
boundary. Don't introduce a third weight — if 1px and 3px don't cover a case,
that's worth a conversation, not a `--rule-width-md`.

### 2.5 Motion

Exactly two approved transitions, both listed here in full:

```css
transition: color 200ms ease;         /* links, index numbers, nav */
transition: font-weight 250ms ease;   /* headings, interactive titles */
```

The only other motion in the system is the `.loading` label's opacity pulse,
which is disabled under `prefers-reduced-motion`. No transforms, no scale, no
translate, no opacity fades on hover, anywhere. If a new component seems to
need an entrance animation or a hover lift, that's the maximalism creeping
back in — say no by default.

---

## 3. UI Primitives

All of the following live in `tokens/`, one file per primitive, each imported
from `index.css`. Keep each file as short as `ledger.css` — if a primitive
file starts approaching 100 lines, that's a sign it's doing too much.

### 3.1 Ledger row (`ledger.css`)
The core pattern — an index number, a title, optional meta line, divided by
the thick rule. Used for project lists, but also the default pattern for
*any* list of things: blog posts, a changelog, search results. Don't build a
separate "list item" component — reuse this.

```html
<div class="ledger-row">
  <div class="ledger-index">01</div>
  <div>
    <h3 class="ledger-title">Street Scene Portfolio</h3>
    <div class="ledger-meta">Godot 4 — Aseprite — Web export</div>
  </div>
</div>
```

### 3.2 Buttons (`buttons.css`)
Two variants, deliberately. `.btn` (ghost/text, the default everywhere) and
`.btn-primary` (inverted block, reserved for the single most important action
on a screen). The inversion is the only place background color carries
meaning anywhere in the system — its scarcity is what makes it legible as
"important." Don't add a third variant without a specific, named reason.

### 3.3 Forms (`forms.css`)
No boxed inputs. A field is a label plus the hairline rule; focus thickens
the rule and colors it with the accent instead of adding a glow or box-shadow.
Placeholders and disabled states use `--muted-opacity` / `--disabled-opacity`
rather than a separate gray token.

```html
<div class="field">
  <label class="field-label" for="email">Email</label>
  <input class="field-input" id="email" type="email" placeholder="you@studio.com" />
</div>
```

### 3.4 Navigation (`nav.css`)
Plain text links separated by a literal `/` in mono type — no pills, no
underline-draw animation, no icons. Current page is shown by weight
(`font-weight: 700` via `aria-current="page"`), the same device as the ledger
row hover, not a new one.

### 3.5 Tags (`states.css`)
Bracket-style — `[ Godot 4 ]` — with no border or background of their own; the
brackets are the boundary. This replaces the chip/pill pattern entirely.

### 3.6 Alerts (`states.css`)
An inline banner using the same top/bottom thick-rule device as everything
else, not a floating toast card. A mono label (`ERROR`, `SAVED`) plus a
message, nothing else.

### 3.7 Loading state (`states.css`)
Text with a slow opacity pulse, not a spinner icon — a spinner would be the
first non-typographic decoration in the whole system. Respect
`prefers-reduced-motion` and remove the pulse entirely for those users rather
than slowing it down.

### 3.8 Empty state (`states.css`)
A direct, left-aligned statement in display type ("Nothing here yet."), not a
centered illustration in a muted box. The empty state is copy doing a job, not
a graphic filling space.

### 3.9 Modals / overlays (not yet built — spec only)
When needed: a modal should feel like turning to a new page in the ledger, not
opening a centered card with a shadow. Full-bleed or edge-anchored panel,
`--ground` background, a single thick rule on the edge nearest the trigger,
content laid out with the exact same type scale as the main page. Close action
is a plain mono "Close" or "×" using `.btn`, not a circular icon button.

---

## 4. Accessibility

- **Focus is always visible and hard-edged** — `outline: 2px solid
  var(--accent)` (or `var(--text)` for `.btn-primary`, since accent-on-inverted
  can lose contrast) with a flat `outline-offset`, never a soft box-shadow
  glow. This is one place brutalism and accessibility point the same
  direction — a hard outline is more legible than a blurred one.
- **Contrast:** verify both ground/text pairs and all three accents against
  both grounds, especially at the small mono sizes tags/labels use. Re-check
  any time an accent hex changes.
- **Motion:** every transition in the system is gated by
  `prefers-reduced-motion` already — keep that discipline for anything new.
- **Touch targets:** `.btn`, `.nav-link`, and form inputs all need a minimum
  ~44px hit area on touch devices even though their visual footprint (a line
  of text plus a thin rule) is much smaller — pad the clickable area with
  transparent padding rather than growing the visible type size.
- **Semantics:** `.nav-link[aria-current="page"]` for current-page state
  (not just a class), real `<label for>` associations in forms, and
  `.loading`/`.alert` elements should carry `role="status"` /
  `aria-live="polite"` where they convey async state changes.

---

## 5. Anti-pattern checklist

Before adding anything to this system, check it against what was explicitly
rejected to get here:

- ❌ Box-shadow, border-radius above 0, or any softened corner
- ❌ Gradients, background images, or noise/grain/scanline textures
- ❌ Icons — reach for a mono word or bracket label instead
- ❌ `color-mix`-synthesized shades, tints, or glows
- ❌ Cards, elevated surfaces, or drop shadows to indicate hierarchy
- ❌ A new hover/interaction effect that isn't a color shift or weight shift
- ❌ A third typeface, a third rule weight, or a third button variant

If a design problem seems to need one of the above to solve it, that's worth
a real conversation before building it — not a quiet exception.

---

## 6. File structure

```
index.css              # imports + Tailwind @theme aliasing
tokens/
  base.css             # type/rule/spacing tokens — nothing themed
  themes.css            # --ground / --text per theme, @layer theme
  modes.css             # --accent per mode, @layer mode
  ledger.css            # the core list/row pattern
  buttons.css           # .btn / .btn-primary
  forms.css             # .field / .field-input / .field-textarea
  nav.css               # .nav / .nav-links / .nav-link
  states.css            # .tag / .alert / .loading / .empty-state
```

Adding a new primitive later (a table, a code block) should mean one new file
in `tokens/`, imported from `index.css`, reusing the existing color/type/
spacing tokens rather than introducing new ones — the moment a new primitive
needs a token that doesn't already exist, treat that as a deliberate,
documented decision (like the accent-brightening note in `modes.css`), not a
silent addition.