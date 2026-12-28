# DNA-Studios — Design Direction

> **Current direction: The Impression**
>
> A composed, expressive studio homepage built around clear hierarchy, spatial confidence and three distinct creative disciplines. It borrows the typographic ambition of *The Composition* without allowing the typography to overwhelm the experience.

This document separates established brand foundations from the proposed homepage direction. It is the working design reference for the current homepage exploration, not a declaration that every site-wide decision is final.

## How to read this document

| Status | Meaning |
|---|---|
| **Locked** | Established brand foundation. Do not change without explicit approval. |
| **Direction** | The selected visual approach for this homepage. Treat it as the current design target. |
| **Default** | A practical starting point that can change during implementation. |
| **Open** | Not decided. Do not silently decide it. Present options or ask. |
| **Placeholder** | Demonstration content, not approved website copy or project data. |

---

## 1. Identity

### Locked
- Studio name: **DNA-Studios**.
- Disciplines: **Game Development**, **Design**, **Software**.
- Founder: **David Quaye**.
- Location: **Accra, Ghana**.
- The actual logo is a fixed asset. Do not redraw, trace or approximate it.
- The electric-blue square is a signature brand element.

### Copy and content
Do not invent studio claims, project names, descriptions, statistics, testimonials or brand lines. Use content from the project's data files or clearly marked placeholders such as `[PROJECT TITLE]`, `[HERO STATEMENT]` and `[ONE-LINE DESCRIPTION]`.

The phrase “Ideas take on weight” has appeared in visual explorations as a conceptual headline. It is **not approved brand copy** unless the owner confirms it.

The earlier draft “Rooted, not bounded.” remains unconfirmed.

---

## 2. Creative direction — The Impression

### Direction
The homepage should feel like a carefully composed visual object: measured, confident and expressive. Its identity comes from the relationship between oversized type, precise rules, generous negative space and distinctive artwork.

It should not look like:
- a generic portfolio template;
- a conventional console dashboard;
- a corporate agency landing page;
- a poster that happens to contain navigation;
- a collection of unrelated animated cards.

### Core principles
1. **Composition before decoration.** Every line, crop, shape and image must support hierarchy or meaning.
2. **Typography carries the weight.** Use large, confident type and deliberate line breaks rather than effects.
3. **Space is an active element.** Leave room around the hero, artwork and discipline panels.
4. **The disciplines are different worlds.** Game Development, Design and Software share the studio's underlying grammar but retain distinct visual languages.
5. **Artwork earns its place.** Use art direction specific to each discipline; avoid generic abstract blobs or decorative geometry.
6. **Precision holds the expression together.** Hairlines, alignment, measured spacing and the blue square provide continuity.
7. **Stillness is part of the motion design.** Motion should clarify construction, state and navigation, then settle.

### Relationship to The Composition
Borrow from The Composition:
- expressive scale;
- strong cropping;
- typography used as a visual form;
- occasional dramatic overlap.

Do not inherit its potential weaknesses:
- typography must not obstruct comprehension;
- cropping must not hide essential content;
- the entire site must not become a single oversized wordmark;
- visual drama must not make project browsing difficult.

---

## 3. Homepage structure

### Direction
The homepage is a composed studio introduction, not a bento launcher.

The current prototype explores this order:

1. **Studio masthead** — actual logo/wordmark lockup, with location as optional metadata.
2. **Hero composition** — one large headline placeholder, a concise studio descriptor placeholder and one controlled visual artwork element.
3. **Three discipline portals** — Game Development, Design and Software.
4. **Selected work** — a project feature with placeholder data and functional previous/next controls.
5. **Closing signature** — a restrained studio identifier and optional closing line placeholder.

This is a prototype structure, not a final information architecture. Navigation, additional studio information, footer content and portal interiors remain open.

### Hero composition
- Large display type is the primary visual anchor.
- Use deliberate line breaks and responsive sizing.
- A narrow supporting column can balance the hero without competing with it.
- Artwork may intersect the hero's spatial field, but must not compromise text contrast or reading order.
- Do not hardcode the conceptual headline as final copy.

### Discipline portals
Each portal is a substantial destination, not a decorative card.

| Portal | Field | Ink | Accent | Visual character |
|---|---|---|---|---|
| Game Development | `#8cf04a` | `#0b1507` | — | Spatial, playful in form, world-oriented |
| Design | `#ff5fa2` | `#1a0a12` | — | Graphic, expressive, image-led |
| Software | `#0f1c24` | `#d7e6ee` | `#4cc9ff` | Precise, systematic, technical |

Use each portal's colors only within its own tile and destination. Do not spread portal colors into unrelated UI.

Each portal should have:
- a clear discipline label;
- a large title;
- discipline-specific artwork;
- a real link or button;
- a visible interaction/focus state.

Do not put the studio logo inside a portal.

### Selected work
The prototype uses one featured-project slot with previous/next controls. All content must remain explicitly placeholder until real project data is connected.

The final project system (carousel, list, grid, case-study index or another pattern) is **Open**.

---

## 4. Layout and responsive behaviour

### Direction
Use a strong editorial composition with a clear vertical rhythm. Avoid forcing every section into identical cards.

### Default prototype values
- Main content max width: `1440px`.
- Desktop outer gutter: `clamp(24px, 3vw, 48px)`.
- Discipline panel gap: `12px`.
- Discipline panel radius: `18px` desktop, `14px` small screens.
- Panel minimum height: `300px` desktop.
- Hero spacing should be generous and scale with viewport width.
- Hairline rules use the current ink color at a restrained opacity; never rely on low-opacity text for readability.

These are prototype values, not permanent tokens.

### Responsive
- Desktop: three discipline panels in one row when space permits.
- Tablet: panels may form a two-plus-one arrangement.
- Mobile: stack panels vertically; keep the hero readable and avoid horizontal scrolling.
- No horizontal overflow at `320px`.
- Keep real content order logical in the DOM; do not use visual reordering that breaks reading order.

Exact breakpoints are **Default**, not Locked. Prototype starting points: `1024px` and `720px`.

---

## 5. Logo and lockup

### Locked
The logo is a fixed asset. Use the existing implementation and geometry:
- `src/components/brand/monogramPaths.ts` is the single source of truth.
- Do not copy logo paths manually.
- Do not redraw, trace or approximate the mark.
- Blue square remains `#0865f5` on every surface.
- On paper, mark and wordmark are ink; on ink, they are paper.
- Use a solid field behind the logo, never a busy image.
- Clearspace: at least one rendered square edge on every side.
- Minimum mark size `24px`; minimum wordmark width `120px`.
- Below `3rem` mark height, use the static mark, not the animated one.

### Lockup
Mark, divider and `DNA-Studios` wordmark use the established geometry:
- Rubik 800 wordmark, exact case `DNA-Studios`;
- label size `0.55 × mark height`;
- divider height `0.6 × mark height`;
- divider width `2px` at small sizes and `0.07 × mark height` at display sizes.

The HTML prototype uses a clearly identified text-only stand-in because the actual logo asset/component is not embedded in this standalone file. Replace it with the real brand component before production. Do not treat the stand-in as a logo redraw.

---

## 6. Typography

### Locked assignments

| Face | Role |
|---|---|
| Rubik variable | Studio voice: wordmark, headings, body, UI |
| Martian Mono variable | Labels, data, code and Software portal display |
| Doto | Game Development portal display, large sizes only |
| Dela Gothic One | Design portal display, large sizes only |

Rules:
- Portal faces are used only inside their own portal surfaces.
- Never use portal faces for body copy, navigation or small labels.
- Doto: weight `900`, roundness `30`.
- Software display uses Martian Mono in its wide setting; labels stay narrower than display.
- Use `font-display: swap`.
- Preload Rubik and Martian Mono; load Doto and Dela Gothic One only on surfaces that use them.

### Type scale — Default

| Token | Size | Weight | Line height |
|---|---|---|---|
| Display | `clamp(3.5rem, 9vw, 8rem)` | 800 | 0.92 |
| H1 | `clamp(2.5rem, 5.5vw, 5rem)` | 800 | 0.95 |
| H2 | `clamp(1.75rem, 3.5vw, 3rem)` | 700 | 1.0 |
| H3 | `clamp(1.25rem, 2vw, 1.75rem)` | 600 | 1.1 |
| Body | `clamp(1rem, 1.1vw, 1.125rem)` | 400 | 1.55 |
| Small | `0.875rem` | 400 | 1.45 |
| Label | `0.6875rem` | Martian Mono 500 | 1.2 |
| Mono | `0.8125rem` | Martian Mono 400 | 1.5 |

Reading text should stay within 58–72 characters per line. Never justify text.

Label case remains **Open**. The prototype uses uppercase labels as an exploration, not a final decision.

---

## 7. Color and surfaces

### Locked base

| Token | Hex |
|---|---|
| Brand blue | `#0865f5` |
| Ink | `#090a0c` |
| Paper | `#f5f4f0` |

Brand blue is reserved for:
- the logo square;
- intro flood and completion;
- focus rings;
- loader;
- brief selection/completion marks.

Do not use it as general decoration.

### Ground — Open
The cream/light ground is the current visual proposal, not a permanent decision. The prototype includes a light/dark switch to compare both.

| Mode | Ground | Surface | Text | Muted |
|---|---|---|---|---|
| Light | `#f5f4f0` | `#e9e7e1` | `#090a0c` | `#3f424a` |
| Dark | `#0c0d12` | `#171922` | `#f1f0ea` | `#a8abbd` |

A theme switch in the prototype is an exploration control, not a proposed permanent site control.

### Contrast — Locked requirement
- Normal text: at least `4.5:1`.
- Large text: at least `3:1`.
- Focus and UI boundaries: at least `3:1`.
- Test contrast on the actual rendered field.
- Do not set text below `0.6` opacity.

---

## 8. Motion

### Logo motion — Locked
The logo's motion is about weight: hairline becomes body, body becomes mass.

| State | Stroke width |
|---|---|
| Hairline | `3` |
| Body | `30` |
| Mass | `44` |
| Loader bead | `40` |
| Square ping | `110` |

The existing `LogoReveal` implementation remains the source of truth for the full brand intro. The prototype includes a simplified, self-contained demonstration sequence only; it does not replace the real logo component or its exact path geometry.

### Motion language — Direction
- **Registration:** hairline rules establish the composition.
- **Formation:** masked/clipped reveals bring in typography and artwork.
- **Mass:** typography settles into its final weight.
- **Completion:** the blue square appears once as a completion signal.
- **Portal transition:** a square-origin window can reveal the destination.

Use one dominant motion technique per moment, then allow stillness. Avoid competing loops, spins, bounce effects and generic fade-up sequences.

### Timing tokens — Default

| Token | Value |
|---|---|
| Micro | `160ms` |
| Base | `400ms` |
| Slow | `720ms` |
| Window | `850ms` |
| Ease out | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Ease in | `cubic-bezier(0.4, 0, 1, 1)` |
| Ease mass | `cubic-bezier(0.65, 0, 0.35, 1)` |

The existing intro sequence is approximately `4.2s` with its established beat timings. Do not silently alter that production sequence.

### Homepage interactions — Prototype defaults
- Portal hover/focus: lift by up to `6px`, scale to `1.01–1.02`, around `220ms`.
- Artwork may reveal or shift subtly, but the title and link remain stable.
- Selected-work controls update the visible placeholder project.
- Portal click in the demo opens an illustrative destination panel; replace this with the actual portal route.
- No perpetual decorative animation.

### Reduced motion — Locked
Respect `prefers-reduced-motion`:
- no drawing, lifting, scaling, glow shift or window expansion;
- show final states immediately;
- use a short overlay fade only where needed;
- all interactive content remains available.

### Open
Scroll motion, ambient effects, parallax, detailed hover behaviours and production route transitions remain Open beyond the rules above.

---

## 9. Interaction and accessibility

- One `h1` per page.
- Use semantic landmarks and real links/buttons.
- A skip-to-content link is first in the tab order.
- Focus is always visible; never remove an outline without a replacement.
- All interactions work with keyboard input.
- Portal panels are links or buttons, never clickable `div` elements.
- Do not use color alone to communicate state.
- Respect reduced motion.
- No infinite motion without a pause or static fallback.
- Forms require visible labels, errors tied with `aria-describedby` and keyboard operability.
- Keep the DOM reading order aligned with the visual order.

---

## 10. Prototype scope

The standalone HTML demo is intended to make the visual and interaction direction tangible. It includes:
- responsive homepage composition;
- light/dark comparison control;
- simplified line-to-mass intro demonstration with skip;
- three interactive discipline panels;
- illustrative portal destination overlay;
- selected-work previous/next controls using placeholders;
- keyboard focus and reduced-motion handling.

It is not production implementation. It does not include the real logo paths, actual project data, final copy, final navigation, or completed portal interiors.

---

## 11. Open decisions

Do not silently resolve these during implementation:
- final light or dark ground;
- navigation pattern;
- final brand line and hero copy;
- approved artwork and imagery for each discipline;
- actual selected-work pattern and project content;
- internal structure of each portal;
- label case;
- footer composition;
- exact responsive breakpoints;
- scroll motion, ambient effects and parallax;
- permanent theme control;
- production portal transition implementation.

---

## 12. Acceptance criteria

A homepage implementation follows this direction when:
1. The first impression is composed, distinctive and recognisably DNA-Studios.
2. The hero has clear hierarchy and does not rely on unapproved copy.
3. The three disciplines are immediately distinguishable without feeling like unrelated brands.
4. Artwork is purposeful and specific to each discipline.
5. Typography, space and alignment do most of the visual work.
6. The blue square remains a meaningful signature, not decoration.
7. Motion explains construction or state, then settles.
8. The selected-work area is functional and uses real data or obvious placeholders.
9. The page works at mobile widths and with keyboard navigation.
10. Reduced-motion users receive the complete experience without the motion effects.
