# Typographic Ledger: Design System

A brutalist system where type and negative space are the entire structure. There
are no cards, no UI icons, no gradients, no synthesized shades, and exactly two
interactions used everywhere: a color shift and a font-weight shift. The
DNA-Studios monogram is the one brand asset: it is the logo, not an interface
icon. Every addition to this system should be judged against that restraint,
not added around it.

---

## 1. Principles

1. **Type and space are the layout.** Hierarchy comes from size, weight, and the
   rule between sections, never from a card, a shadow, or a background panel.
2. **One interaction language.** Interactive elements respond with a color
   change (toward the mode's accent) and/or a font-weight change. No new hover
   effect gets invented per component. Extend these two; don't add a third.
3. **Every color is a deliberate flat value.** No `color-mix`-synthesized
   shades, no gradients, no opacity-stacked tints beyond the single
   `--muted-opacity` value used for de-emphasis. If a component needs a new
   color, that's a decision to make explicitly, not derive automatically.
4. **The rule is the only structural device.** A single thick line
   (`--rule-width`) divides sections. It replaces borders-as-decoration,
   card outlines, and dividers-as-afterthought. There is exactly one kind of
   division in this system.
5. **Content sits directly on the ground.** No surface/elevated-surface layer.
   If something needs to look "above" something else, that's z-index and
   spacing doing the work, not a lighter background color.

---

## 2. Foundations

### 2.1 Color

Three UI tokens per combination of theme × mode: `--ground`, `--text`,
`--accent`. Nothing else. No `--surface`, no `--border-strong`, no glow. One
fixed brand token sits outside that set: `--brand`, used only by the monogram
and the app icons.

| Token | Dark theme | Light theme |
|---|---|---|
| `--ground` | `#0b0b0a` | `#f0efe9` |
| `--text` | `#f0efe9` | `#0b0b0a` |
| `--brand` (logo only) | `#0865f5` | `#0865f5` |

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
original hues. Check again if hues change.

### 2.2 Typography

Two families only:

- **`--font-display`: Archivo**, loaded as a variable font across `wght
  100–900`. This is what makes the weight-shift hover interaction animate
  smoothly instead of snapping between static cuts. If Archivo is ever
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

Content lives in a `max-width: 1440px` column, centered, at every breakpoint.
The nav bar sits full-width across the viewport (outside the content column)
with its own thick bottom rule, anchoring the page regardless of scroll
position. Page content below is constrained to the column width.

### 2.4 The rule

`--rule-width` (3px) is the only divider in the entire system.
`--rule-width-hairline` (1px) exists solely for form fields, where a full 3px
line under every input would be too heavy for something that isn't a section
boundary. Don't introduce a third weight. If 1px and 3px don't cover a case,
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
back in. Say no by default.

---

## 3. UI Primitives

All of the following live in `tokens/`, one file per primitive, each imported
from `index.css`. Keep each file as short as `ledger.css`. If a primitive
file starts approaching 100 lines, that's a sign it's doing too much.

### 3.1 Ledger row (`ledger.css`)
The core pattern: an index number, a title, optional meta line, divided by
the thick rule. Used for project lists, but also the default pattern for
*any* list of things: blog posts, a changelog, search results. Don't build a
separate "list item" component. Reuse this.

```html
<div class="ledger-row">
  <div class="ledger-index">01</div>
  <div>
    <h3 class="ledger-title">Street Scene Portfolio</h3>
    <div class="ledger-meta">Godot 4 · Aseprite · Web export</div>
  </div>
</div>
```

### 3.2 Buttons (`buttons.css`)
Two variants, deliberately. `.btn` (ghost/text, the default everywhere) and
`.btn-primary` (inverted block, reserved for the single most important action
on a screen). The inversion is the only place background color carries
meaning anywhere in the system. Its scarcity is what makes it legible as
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
The DNA-Studios monogram sits at the start as the home link. It is the only
graphic in the nav; the links themselves stay text-only. Plain text links are
separated by a literal `/` in mono type, with no pills, no underline-draw
animation, no UI icons. Current page is shown by weight (`font-weight: 700`
via `aria-current="page"`), the same device as the ledger row hover, not a new
one.

### 3.5 Tags (`states.css`)
Bracket-style, like `[ Godot 4 ]`, with no border or background of their own; the
brackets are the boundary. This replaces the chip/pill pattern entirely.

### 3.6 Alerts (`states.css`)
An inline banner using the same top/bottom thick-rule device as everything
else, not a floating toast card. A mono label (`ERROR`, `SAVED`) plus a
message, nothing else.

### 3.7 Loading state (`states.css`)
Text with a slow opacity pulse, not a spinner icon. A spinner would be the
first non-typographic decoration in the whole system. Respect
`prefers-reduced-motion` and remove the pulse entirely for those users rather
than slowing it down.

### 3.8 Empty state (`states.css`)
A direct, left-aligned statement in display type ("Nothing here yet."), not a
centered illustration in a muted box. The empty state is copy doing a job, not
a graphic filling space.

### 3.9 Modals / overlays (not yet built, spec only)
When needed: a modal should feel like turning to a new page in the ledger, not
opening a centered card with a shadow. Full-bleed or edge-anchored panel,
`--ground` background, a single thick rule on the edge nearest the trigger,
content laid out with the exact same type scale as the main page. Close action
is a plain mono "Close" or "×" using `.btn`, not a circular icon button.

---

## 4. Accessibility

- **Focus is always visible and hard-edged:** `outline: 2px solid
  var(--accent)` (or `var(--text)` for `.btn-primary`, since accent-on-inverted
  can lose contrast) with a flat `outline-offset`, never a soft box-shadow
  glow. This is one place brutalism and accessibility point the same
  direction. A hard outline is more legible than a blurred one.
- **Contrast:** verify both ground/text pairs and all three accents against
  both grounds, especially at the small mono sizes tags/labels use. Re-check
  any time an accent hex changes.
- **Motion:** every transition in the system is gated by
  `prefers-reduced-motion` already. Keep that discipline for anything new.
- **Touch targets:** `.btn`, `.nav-link`, and form inputs all need a minimum
  ~44px hit area on touch devices even though their visual footprint (a line
  of text plus a thin rule) is much smaller. Pad the clickable area with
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
- ❌ UI icons. Reach for a mono word or bracket label instead. The DNA-Studios
  monogram is the sole brand exception
- ❌ `color-mix`-synthesized shades, tints, or glows
- ❌ Cards, elevated surfaces, or drop shadows to indicate hierarchy
- ❌ A new hover/interaction effect that isn't a color shift or weight shift
- ❌ A third typeface, a third rule weight, or a third button variant

If a design problem seems to need one of the above to solve it, that's worth
a real conversation before building it, not a quiet exception.

---

## 6. File structure

```
index.css              # imports + Tailwind @theme aliasing
tokens/
  base.css             # type/rule/spacing tokens, nothing themed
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
spacing tokens rather than introducing new ones. The moment a new primitive
needs a token that doesn't already exist, treat that as a deliberate,
documented decision (like the accent-brightening note in `modes.css`), not a
silent addition.

# Typographic Ledger: Mode Riders (Section 7)

*An extension to the base design system. Read this after Sections 1–6; it
does not replace them. The base skin (type, color tokens, rule, spacing,
motion) is the shell every page loads with. A rider only activates once the
user has navigated into a section that declares a mode, and it only touches
the page below the nav. The nav bar, ledger list pattern, and type scale
stay in the base skin everywhere, always.*

---

## 7.0 How activation works

Mode is set once, at the section root, via the same mechanism EduNexus
already uses for portal scoping (a `data-mode` attribute), so this is a
pattern you're extending, not inventing:

```html
<main data-mode="game-dev">
  <!-- game-dev rider tokens/rules are active for everything inside -->
</main>
```

Rules:

- `data-mode` is set **once**, at the section wrapper, never per-component.
  A component doesn't know or care what mode it's in. It just reads
  whatever token values cascade down.
- Leaving the section (nav back to `/` or to a different mode) returns to
  base skin. No mode's rider leaks into another mode's section or into the
  shell.
- The base skin has no `data-mode`. It's the implicit fourth state, not a
  named mode. If `data-mode` is absent, every rider is inert and every
  component renders exactly as specced in Sections 1–6.
- Each rider is additive only. It can add a token or a rule; it cannot
  override or unset a base rule (a game-dev section still uses the same
  `--ground`/`--text` pair, the same rule width, the same ledger row markup; 
  it just gets one extra thing layered on top).

---

## 7.1 `software-dev`: no rider

This mode *is* the base skin's native tongue. The weight/color shift, the
mono metadata, the ledger-as-list-of-everything pattern all read as
"engineering" already. No additional token, no additional rule. If a future
software-dev component ever seems to need one, treat that as a base-skin
proposal (Section 6 process), not a rider. The base skin should keep
getting refined toward this mode, not diverge from it.

---

## 7.2 `game-dev` rider: one motion primitive

**What it is.** A single additional transition, scoped to one named
component class, authorized nowhere else:

```css
[data-mode="game-dev"] .playable {
  transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

[data-mode="game-dev"] .playable:hover,
[data-mode="game-dev"] .playable:focus-visible {
  transform: translateY(-4px);
}
```

- One duration (180ms), one easing curve (the overshoot; it's the one place
  in the whole system allowed to feel springy instead of mechanical), one
  transform value (`translateY(-4px)`, nothing else, no scale, no rotate).
- `.playable` is applied deliberately, by you, to the specific things that
  are *interactive in a game sense*: a project card for IRREGULAR/Abɔde/Gold
  & Iron, a sprite preview, the snake hero if it ever lives inside a
  game-dev section. It is not a blanket replacement for `.ledger-row` hover.
  A game-dev section still uses plain ledger rows for changelog entries,
  devlogs, credits. `.playable` marks the handful of elements that are
  meant to feel like they have physical weight.
- Respects `prefers-reduced-motion` exactly like every other transition in
  the system. The translate is removed, not slowed, for those users.

**What it does not authorize.** No new easing curves beyond this one, no
scale/opacity combos, no per-component bespoke motion. If a game-dev
component wants to animate and `.playable` doesn't fit it, that's a
Section 6 conversation, not a quiet second class.

**Why it exists.** Weight/color shift reads as *state change*, correct for
software, wrong for play. One spring-y lift gives game-dev sections a single
moment of physicality without opening the door to a maximalist motion
library.

---

## 7.3 `graphic-design` rider: one image treatment

**What it is.** A governed full-bleed or edge-anchored image slot, for case
studies and poster-style work, plus the token it needs:

```css
[data-mode="graphic-design"] {
  --duotone-strength: 1;
}

[data-mode="graphic-design"] .plate {
  aspect-ratio: 3 / 4;  /* or 16 / 9; pick one per plate, not per breakpoint */
  filter: grayscale(1) sepia(0.15)
          drop-shadow(0 0 0 transparent); /* placeholder; see note */
  background-blend-mode: multiply;
}
```

- `.plate` is the only element in the system allowed to show a raster
  image as a compositional device rather than an inline illustration of
  copy. It gets one crop ratio, chosen once per plate, not responsively
  reflowed per breakpoint (crop-in-CSS at different ratios per screen size
  fights the "content sits directly on the ground" principle. Pick the
  ratio the image was composed for and letterbox rather than reflow).
- Color treatment is capped at a single duotone-in-accent overlay
  (`background-blend-mode: multiply` against the mode's `--accent`), with no
  arbitrary filters, no gradient overlays, no vignette. This is the
  equivalent of the accent-brightening footnote in `modes.css`: a single,
  documented color operation, not an open-ended toolkit.
- A `.plate` is always paired with the existing mono label
  (`--font-mono`, uppercase, tracked) underneath it, exactly like a ledger
  row's meta line, so an image never floats as an unlabeled object; it's
  still "data" the way everything else in the system is.
- Rule discipline still applies: a `.plate` sits between the same
  `--rule-width` dividers as any other section. It does not get its own
  border, shadow, or rounded corner.

**What it does not authorize.** No card treatment around the image, no
gradient scrims, no more than one duotone accent per plate, no
grid-of-thumbnails gallery component (that's a Section 6 conversation if you
ever need it; this rider covers one image at a time, composed
deliberately, not a masonry grid).

**Why it exists.** Graphic design's other language (composition, image, and
texture) currently has no system-native way to appear; it can only sit on
top of the system as an embedded picture. This gives it exactly one
governed slot instead of leaving the boundary undefined.

---

## 7.4 What stays true in every mode, no exceptions

- `--ground` / `--text` per theme, unchanged.
- The ledger row is still the default list pattern in every mode. Riders
  add a component *alongside* it (`.playable`, `.plate`), they never
  replace it.
- Rule width stays 3px / 1px, no third weight, in every mode.
- Type scale, both families, unchanged in every mode. A rider adds motion or
  imagery, never a typeface.
- Focus states stay hard-edged (`outline: 2px solid var(--accent)`) in every
  mode, including inside `.playable` and around `.plate` when it's
  interactive.

---

## 7.5 File structure addition

```
tokens/
  ...(unchanged)
  riders/
    game-dev.css          # .playable: one transition, gated by data-mode
    graphic-design.css    # .plate: one image treatment, gated by data-mode
```

Each rider file is intentionally tiny. If `game-dev.css` or
`graphic-design.css` ever approaches the size of `ledger.css`, that's a
signal the rider has grown into a second design system, not a scoped
exception, and it's worth a real conversation before it grows further.