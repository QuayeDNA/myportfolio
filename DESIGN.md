# DNA-Studios — Design System

**Project:** DNA-Studios  
**Brand line:** Rooted, not bounded.  
**Status:** Active design direction — iterative  
**Primary experience:** Asymmetrical visual launcher  
**Scope:** Homepage, shared visual foundations and launcher components. Individual discipline portals will receive separate specifications.

---

# 1. Design philosophy

DNA-Studios is an independent creative technology studio working across Game Development, Design, and Software.

The website should feel like a carefully crafted creative environment rather than a conventional agency website, portfolio template, or generic SaaS landing page.

The homepage is an invitation to explore.

It should communicate the studio's personality through composition, color, typography, artwork, and interaction. It should not attempt to explain everything on the first screen.

## Core principles

1. **Visual discovery over explanation.** Let visitors understand the studio by exploring its work and creative worlds.
2. **Size is importance.** Tile proportions establish hierarchy before visitors read the content.
3. **Asymmetry over uniformity.** The composition should feel deliberate, varied, and visually engaging.
4. **Distinct worlds, shared identity.** Each discipline has its own visual language while remaining recognisably DNA-Studios.
5. **Restraint over information density.** Every piece of text must earn its place.
6. **Real work over decoration.** Prefer actual projects, artwork, interfaces, and experiments over generic visual filler.
7. **Personality over convention.** Avoid predictable portfolio patterns and overused interface treatments.

The website should feel handcrafted and considered. Avoid generic AI-generated aesthetics, arbitrary gradients, excessive glass effects, decorative blobs, and repetitive card layouts.

---

# 2. Brand identity

## 2.1 Brand

**Name:** DNA-Studios  
**Tagline:** Rooted, not bounded.  
**Founder:** David Quaye  
**Location:** Accra, Ghana

DNA-Studios brings together software engineering, visual design, and game development under one independent creative studio.

## 2.2 Logo characteristics

The supplied logo is the primary visual reference for the identity.

Its defining characteristics:

- Heavy, even-thickness stroke.
- Softly rounded corners.
- Squarish bowls and geometric construction.
- 45-degree diagonals.
- One electric-blue rounded square as the signature accent.

Typography and interface details should complement these characteristics.

### Logo rules

- Preserve the original geometry and proportions.
- Do not redraw, distort, or approximate the monogram.
- Maintain the electric-blue accent.
- Use the approved light treatment on dark backgrounds where necessary.
- Maintain adequate clear space.
- Do not introduce competing decorative symbols.

**Primary blue:** `#0865f5`

The blue square is the signature accent, not a general-purpose color to distribute throughout every component.

---

# 3. Typography system

## 3.1 Typographic philosophy

The typography is derived from the geometry of the DNA-Studios logo.

The logo is heavy, consistent in stroke thickness, softly rounded, and squarish. Typefaces should reinforce this construction.

The system uses:

- Rounded, geometric typography for the shared studio identity.
- Distinctive display faces for the three disciplines.
- A shared monospace family for labels, metadata, and technical information.

The three discipline typefaces should create distinct personalities without making the website feel like three unrelated products.

**Rubik is the shared foundation. The discipline display faces provide the individual voices.**

## 3.2 Wordmark

**Lockup:** `[Logo] | DNA-Studios`

| Property | Specification |
|---|---|
| Typeface | Rubik |
| Weight | ExtraBold 800 or Black 900 |
| Case | Title case: `DNA-Studios` |
| Letter spacing | Approximately `-0.01em` |
| Relative size | Approximately 55% of the logo's height |
| Color | Appropriate foreground color for the surface |

Use one weight across the complete wordmark. Do not make `DNA` bold and `Studios` light.

The text should visually balance with the monogram rather than overpower it.

### Divider

Use a short vertical shape rather than a plain pipe character.

- Height: approximately 60% of the logo height.
- Rounded corners matching the logo's geometry.
- Consistent visual weight with the wordmark.

### Optional blue detail

At large wordmark sizes, the dot of the `i` may be replaced with the blue rounded square.

This is an optional lockup variation, not a universal rule. Preserve the blue accent in the logo itself as the primary treatment.

## 3.3 Site type set

All typefaces are available through Google Fonts.

| Role | Core / shared | Game Development | Design | Software |
|---|---|---|---|---|
| Display | Rubik 800 | Doto | Dela Gothic One | Martian Mono |
| Text | Rubik 400–500 | Rubik | Rubik | Rubik |
| Labels and data | Martian Mono | Martian Mono | Martian Mono | Martian Mono |

### Core — Rubik

**Primary use:**
- Wordmark.
- Shared headings.
- Navigation.
- Body copy.
- Buttons and interface elements.
- Shared components across all portals.

Recommended weights:

- 400: body copy.
- 500: navigation and interface labels.
- 700–800: headings.
- 900: selected large display treatments and wordmark, where appropriate.

Rubik should provide continuity across the whole website.

### Game Development — Doto

**Primary use:**
- Large game titles.
- Display typography.
- Selected HUD elements.
- Large visual statements.

Use Doto's roundness axis around 40 as a starting point, subject to visual testing.

The rounded-square character should echo the blue square in the logo.

Doto is a display face, not a body font. Do not use it for dialogue, descriptions, small interface labels, or long-form reading.

### Design — Dela Gothic One

**Primary use:**
- Poster-scale headlines.
- Large editorial statements.
- Graphic compositions.
- Selected project titles.

Dela Gothic One provides a strong, expressive visual voice.

Its heavier construction and sharper corners distinguish it from Rubik. Keep it at large sizes where its character can be appreciated.

Do not use it for small labels, paragraphs, or dense interface content.

### Software — Martian Mono

**Primary use:**
- Large technical display headings.
- Software portal identity.
- Code-related visual treatments.
- Technical information.

Martian Mono provides a structured, squarish monospace voice.

Use the wide setting for display treatments where appropriate. Use the narrower setting for labels and metadata.

Avoid using wide monospace text for long paragraphs or content that needs to fit narrow mobile layouts.

## 3.4 Typography rules

- Rubik remains the shared interface and reading font.
- Martian Mono is the shared technical and metadata font.
- Each discipline display font stays primarily within its own visual environment.
- Do not use Doto or Dela Gothic One for ordinary body text.
- Do not use the discipline fonts indiscriminately in shared navigation.
- Avoid excessive font-weight changes.
- Use tracking and line-height to improve readability rather than forcing every heading into a fixed width.

## 3.5 Fonts to avoid

Avoid introducing the following as replacements or secondary system fonts without a deliberate design reason:

- Inter
- Space Grotesk
- DM Sans
- Plus Jakarta Sans
- Sora
- Outfit
- Syne
- Fraunces
- Playfair Display
- JetBrains Mono
- Space Mono
- IBM Plex Mono
- DM Mono
- Press Start 2P
- Pixelify Sans

The purpose is to preserve a distinctive, coherent identity rather than accumulate familiar font combinations.

---

# 4. Color system

The homepage uses a dark neutral foundation with three distinct discipline identities.

## 4.1 Global colors

| Token | Value | Purpose |
|---|---|---|
| `--ground` | `#0c0d12` | Main page background |
| `--tile` | `#171922` | Default tile surface |
| `--text` | `#f1f0ea` | Primary text |
| `--text-nav` | `#c9c8c0` | Navigation text |
| `--muted` | `#a8abbd` | Secondary text and metadata |
| `--hover-bar` | `#1d1f2b` | Navigation hover surface |
| `--brand-blue` | `#0865f5` | DNA-Studios signature accent |

## 4.2 Discipline colors

### Game Development

| Token | Value |
|---|---|
| Background | `#8cf04a` |
| Text | `#0b1507` |
| Ambient glow | `#2f6a14` |

The game development identity should feel imaginative, expressive, and world-oriented.

### Design

| Token | Value |
|---|---|
| Background | `#ff5fa2` |
| Text | `#1a0a12` |
| Ambient glow | `#8a2a5c` |

The design identity should feel graphic, experimental, and expressive.

### Software

| Token | Value |
|---|---|
| Background | `#0f1c24` |
| Text | `#d7e6ee` |
| Accent | `#4cc9ff` |
| Border | `#1f5d73` |
| Ambient glow | `#12607f` |

The software identity should feel technical, precise, and contemporary.

### Contact / contrast surface

| Token | Value |
|---|---|
| Background | `#f1efe6` |
| Text | `#14151c` |
| Muted | `#46485a` |

Use sparingly as a contrast surface.

## 4.3 Color rules

- Discipline colors belong primarily to their respective discipline tiles and ambient lighting.
- The blue brand accent belongs to the DNA-Studios identity.
- Do not distribute all discipline colors across unrelated interface elements.
- Avoid gradients except for the ambient background glow.
- Verify every foreground/background pairing before shipping.
- Re-check contrast whenever a color value changes.

## 4.4 Ambient lighting

A subtle radial glow sits behind the launcher grid.

Suggested starting values:

- Position: 35% horizontal, 25% vertical.
- Size: approximately 1000 × 560px.
- Fade: transparent by approximately 70%.
- Default color: `#262a4a`.

When a discipline tile receives hover or keyboard focus, the glow may shift to its corresponding ambient color.

The effect should enhance depth without becoming the primary visual feature.

---

# 5. Homepage composition

## 5.1 Selected direction: Asymmetrical launcher

The homepage uses an asymmetrical bento-style layout.

The launcher should behave like a visual entry point into the studio.

It is not a traditional hero section followed by a row of three service cards.

The three discipline tiles are the primary destinations. Their size, color, artwork, and position establish the hierarchy.

Supporting tiles should add personality and useful navigation without competing for attention.

### Composition principles

- Use varied tile proportions.
- Give the three discipline destinations the strongest visual presence.
- Use negative space deliberately.
- Keep supporting information minimal.
- Avoid uniform three-column card arrangements.
- Do not fill empty space simply because it exists.
- Maintain visual rhythm across the composition.

## 5.2 Navigation

The top navigation is secondary to the launcher.

Expected items:

- Home
- About
- Contact
- Skip to resume

Keep it restrained and unobtrusive.

The launcher itself is the primary navigation system.

## 5.3 Grid and spacing

Initial desktop specifications:

| Property | Value |
|---|---|
| Columns | 4 equal columns |
| Gap | `14px` |
| Maximum width | `1200px` |
| Row heights | `200px / 200px / 190px / 84px` |
| Vertical page padding | `28px` |
| Horizontal page padding | `clamp(16px, 4vw, 56px)` |
| Tile padding | `20px` |
| Tile radius | `22px` |

The top bar sits above the grid with approximately 24px of separation.

These values are starting specifications. Adjust them when actual artwork and content are introduced.

## 5.4 Tile sizes

| Type | Grid span | Purpose |
|---|---|---|
| Hero | 2 × 2 | Primary discipline destination |
| Tall | 1 × 2 | Secondary discipline destination |
| Wide | 2 × 1 | Identity or featured content |
| Square | 1 × 1 | Supporting content or philosophy |
| Strip | 4 × 1 | Compact metadata or navigation |

Prefer existing tile proportions before inventing new sizes.

---

# 6. Tile system

## 6.1 General rules

Tiles are containers, not decorative cards.

Their proportions and visual treatments communicate hierarchy.

- Keep the number of tile sizes limited.
- Avoid unnecessary labels and explanatory copy.
- Avoid excessive rounded chips and pill-shaped controls.
- Avoid repeated calls to action.
- Use typography and artwork to establish personality.
- Keep decorative elements purposeful.

## 6.2 Discipline tiles

The three discipline tiles are interactive destinations.

Each tile should preview the world visitors are about to enter.

### Game Development

- Lime-green identity.
- Doto for large display typography.
- Artwork may include game environments, characters, pixel-art silhouettes, or other genuine project imagery.
- Avoid generic game-controller icons and stock gaming visuals.

### Design

- Pink identity.
- Dela Gothic One for large display typography.
- Strong graphic composition and actual design work.
- Avoid treating the tile as a conventional design-service card.

### Software

- Dark blue identity.
- Martian Mono for technical display treatments.
- Actual interface details, product screenshots, or meaningful technical visuals.
- Avoid meaningless terminal decoration.

### Interaction

The entire tile should be a navigation target.

A small, understated text action such as `EXPLORE ↗` is acceptable.

Do not use large pill-shaped launch buttons or repeated rounded chips.

## 6.3 Philosophy tile

The philosophy tile occupies the available square space in the launcher.

Its purpose is to introduce the studio through a short rotating statement.

It is not an information panel.

### Approved rotating messages

1. Worlds worth getting lost in.
2. Design that gives ideas a feeling.
3. Software that makes things possible.

### Content restrictions

The tile should contain **only the rotating sentence**.

Do not add:

- An explanatory heading.
- A category label.
- A discipline number.
- A supporting paragraph.
- A footer.
- A call to action.
- Statements such as "Three disciplines / one studio".

The sentence alone is enough.

The homepage should create curiosity rather than explain the entire studio immediately.

### Animation

- Rotate between the three messages.
- Suggested interval: approximately 3.6 seconds.
- Use a subtle crossfade and slight positional transition.
- Avoid typewriter effects, bouncing, or distracting movement.
- Respect `prefers-reduced-motion`.

The animation should add life to the layout without demanding attention.

## 6.4 Supporting tiles

Supporting tiles may communicate:

- Studio identity.
- Founder information.
- Contact details.
- Resume access.
- Selected facts or metadata.

Only include information that genuinely contributes to the composition.

Do not introduce content merely to fill a tile.

## 6.5 Selected Work

The Selected Work section remains in its current composition for now.

Its current direction is acceptable as an interim design.

Future refinement should prioritize:

- Actual project artwork.
- Clear visual hierarchy.
- Short project descriptions.
- Strong project imagery.
- Individual project pages for deeper exploration.

Avoid turning the section into a text-heavy case-study index.

---

# 7. Shape and depth

## 7.1 Geometry

The interface should reflect the logo's geometric construction.

- Rounded corners.
- Squarish proportions.
- Consistent stroke weights.
- Restrained use of borders.
- Deliberate spacing.

### Initial tokens

| Token | Value |
|---|---|
| `--radius-tile` | `22px` |
| Resting shadow | None |
| Lifted shadow | `0 26px 60px -24px #000` |

Avoid introducing excessive pill shapes.

The logo's rounded-square geometry should inform the interface, but not every element needs to be rounded into a capsule.

## 7.2 Depth

Depth comes primarily from interaction and ambient lighting.

Tiles should remain visually grounded at rest.

Do not apply heavy shadows to every tile.

---

# 8. Interaction and motion

## 8.1 Interaction language

The launcher should use one consistent interaction language.

- Hover and focus both lift interactive tiles.
- Focus must remain visibly distinct from hover.
- The ambient glow responds to focused or hovered discipline tiles.
- Entire discipline tiles are interactive.
- Supporting tiles are interactive only when they have a meaningful destination.

## 8.2 Tile motion

Suggested starting values:

| Motion | Specification |
|---|---|
| Entrance | Fade and rise into position |
| Entrance duration | `700ms` |
| Entrance easing | `cubic-bezier(.2, .9, .3, 1)` |
| Hover/focus lift | `translateY(-6px) scale(1.02)` |
| Lift duration | `220ms` |
| Ambient glow | `500ms ease` |

Avoid excessive overshoot or motion that makes the interface feel like a game dashboard.

## 8.3 Reduced motion

When `prefers-reduced-motion: reduce` is enabled:

- Remove entrance movement.
- Remove hover/focus lift transitions.
- Remove ambient glow transitions.
- Keep all content and navigation available.
- Avoid requiring animation to understand the page.

---

# 9. Accessibility

Accessibility is part of the design system, not a final polish step.

## 9.1 Semantic structure

- Use semantic HTML.
- Use real `<a href>` elements for navigation tiles.
- Avoid clickable `div` elements.
- Use one primary `h1`.
- Use appropriate heading hierarchy.
- Label navigation landmarks.

## 9.2 Contrast

Minimum WCAG contrast targets:

- Normal text: 4.5:1.
- Large text: 3:1.

Check all discipline foreground/background pairs.

Pay particular attention to:

- Small monospace labels.
- Muted text on dark tiles.
- Pink and lime tile text.
- Software accent text.
- Focus indicators.

Do not assume a color combination passes simply because it looks visually clear.

## 9.3 Keyboard access

- Every interactive tile must be keyboard accessible.
- Provide visible focus states.
- Focus indicators should be distinct from hover effects.
- Ensure focus order follows the visual and semantic hierarchy.
- Do not show keyboard-navigation instructions unless the corresponding behavior has actually been implemented.

## 9.4 Responsive text

- Use fluid typography where appropriate.
- Allow headings to wrap naturally.
- Avoid fixed desktop line breaks on mobile.
- Keep body text comfortable to read.
- Prevent long technical strings from overflowing containers.

---

# 10. Responsive behavior

The current launcher is primarily a desktop composition.

Responsive behavior must be deliberately designed rather than treated as a simple reduction in tile size.

## Desktop

- Four-column asymmetrical grid.
- Preserve the primary discipline hierarchy.
- Maintain negative space and visual rhythm.

## Tablet

- Rebalance tile proportions.
- Reduce the number of columns where necessary.
- Preserve the three primary destinations.
- Avoid squeezing desktop proportions into an unsuitable width.

## Mobile

- Use a deliberate stacked composition.
- Keep discipline destinations visually prominent.
- Avoid excessively tall tiles.
- Keep the philosophy tile concise.
- Ensure all navigation targets remain comfortably usable.

Use fluid typography:

```css
:root {
  --text-body: clamp(1rem, 0.95rem + 0.2vw, 1.125rem);
  --heading-page: clamp(2.5rem, 5vw, 5.5rem);
  --heading-tile: clamp(1.75rem, 3vw, 3.5rem);
  --heading-display: clamp(3rem, 8vw, 8rem);
}
```

These are initial values, not fixed requirements.

---

# 11. Implementation guidance

Preferred frontend stack:

- React
- TypeScript
- Tailwind CSS

## Suggested organization

```text
src/
├── components/
│   ├── navigation/
│   │   └── Header.tsx
│   ├── launcher/
│   │   ├── LauncherGrid.tsx
│   │   ├── DisciplineTile.tsx
│   │   ├── PhilosophyTile.tsx
│   │   └── SupportingTile.tsx
│   └── work/
│       └── SelectedWork.tsx
├── pages/
│   └── Home.tsx
├── styles/
│   ├── tokens.css
│   ├── typography.css
│   ├── launcher.css
│   └── motion.css
└── assets/
    ├── brand/
    ├── game-development/
    ├── design/
    └── software/
```

This is a suggested organization, not a mandatory architecture.

## Font loading

Use Google Fonts.

Load only the weights and families needed by the current page.

Suggested loading strategy:

- Rubik: shared interface and body weights.
- Martian Mono: labels and metadata.
- Doto: defer until needed by the Game Development experience.
- Dela Gothic One: defer until needed by the Design experience.

Preload only fonts that are immediately visible and important to the initial rendering. Avoid loading every discipline font on every page.

---

# 12. Things to avoid

The following treatments conflict with the intended design direction:

- Generic AI-generated website aesthetics.
- Predictable three-card layouts.
- Excessive rounded pills and chips.
- Unnecessary status badges.
- Large introductory hero paragraphs.
- Walls of text.
- Repeated calls to action.
- Generic stock imagery.
- Arbitrary gradients.
- Excessive glassmorphism.
- Overuse of icons.
- Every tile having the same visual weight.
- Overuse of the discipline display fonts.
- Using decorative typography for body copy.
- Explaining the entire studio on the first screen.

The homepage should leave room for discovery.

---

# 13. Current decisions and unresolved work

## Confirmed

- [x] DNA-Studios brand identity.
- [x] "Rooted, not bounded." tagline.
- [x] Supplied geometric logo as the identity reference.
- [x] Electric blue as the signature accent.
- [x] Asymmetrical launcher as the preferred homepage direction.
- [x] Dark neutral foundation.
- [x] Distinct discipline colors.
- [x] Rubik as the shared typeface.
- [x] Doto for Game Development display typography.
- [x] Dela Gothic One for Design display typography.
- [x] Martian Mono for Software display typography and shared metadata.
- [x] Removal of the previous Syne, Fraunces, JetBrains Mono, and Pixelify Sans assignments.
- [x] Visual-first homepage.
- [x] Removal of the large introductory hero.
- [x] Removal of the availability chip.
- [x] Avoidance of pill-shaped launch buttons.
- [x] Philosophy tile contains only its rotating sentence.
- [x] Selected Work retained in its current form for now.

## Still open

- [ ] Final artwork for the three discipline tiles.
- [ ] Final supporting tile content.
- [ ] Final Selected Work composition.
- [ ] Detailed About and Contact page treatments.
- [ ] Individual discipline portal designs.
- [ ] Final responsive grid adjustments.
- [ ] Final motion timings.
- [ ] Keyboard arrow-navigation behavior.
- [ ] Whether a light theme is required.
- [ ] Final wordmark optical proportions and lockup.

---

# 14. Final design principle

**Make visitors want to look closer.**

DNA-Studios should be introduced through visual character, composition, and carefully chosen words.

The homepage should invite visitors into the studio rather than explain the studio from a distance.

Not every detail needs to be visible. Not every question needs to be answered immediately.

The design should leave enough room for curiosity, exploration, and discovery.