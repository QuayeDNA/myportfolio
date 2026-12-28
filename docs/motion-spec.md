# DNA-Studios — Logo Motion Spec

Status: proposed v1 · Branch: `site-redesign`
Direction sources: `logo-animation`, `motion-art-direction`, `svg-animation`, `accessible-animation`

## 1. Intent

> A blue pen writes the DNA-Studios mark along its own 45° diagonal, then becomes the full stop.

One idea, one technique, one settle. The mark is not decorated; it is written.

## 2. Direction

- **Tone:** calm–sharp (premium tech).
- **Personality:** Premium — 350–600 ms per move, no overshoot, long decel.
- **Rule:** lock one motion language and reuse it across every variant. Consistency reads as confidence.

## 3. Motion language (locked)

| Property | Choice |
|---|---|
| Easing family | Out: `cubic-bezier(0.22, 1, 0.36, 1)` · In/exit: `cubic-bezier(0.4, 0, 1, 1)` |
| Base timing unit | `0.4s` (micro `.2s`, base `.4s`, macro `.8s`) |
| Transition family | 45° mask reveal + crossfade only. No spins, no fade-ups, no scale-pop |
| Stagger | `30ms`, left → right |
| Motion intensity | Mark does not transform. Reveal edge only. Overshoot `0%` |
| Hold discipline | ≥ `0.3s` of stillness after the wordmark before exit |

GSAP equivalents: `power3.out` for the out curve, `power2.in` for exits. No third ease.

## 4. Concept & technique

The mark is a **filled monoline compound path** plus a blue rounded square. That decides the mechanism:

- **Chosen: mask wipe.** A `<clipPath>` edge reveals the filled ink.
- **Rejected: stroke draw-on.** Our paths are filled outlines, not strokes. `stroke-dashoffset` would need hand-authored centerlines and risks drifting from the real mark. The mask preserves geometry exactly.
- The mask edge is a **2px blue 45° hairline** — the pen — matching the N diagonal. Ink appears behind it. At the end the pen resolves into the blue square.
- **Wordmark:** per-letter clip reveal (`inset` wipe), the one separate technique the logo skill allows.
- **Divider:** `scaleY` from 0 → 1.

No mark scale, no bounce, no rotation, no generic text fade-up.

## 5. Geometry & clearspace

- viewBox `11.25 13 3000 1496.6539`; group transform `matrix(11.052984, …)`.
- Mark (path space) ≈ `62–333 × 315–450`; blue square `196.25, 413, 40 × 40, rx 8.956686`.
- Pen: `stroke-width: 2` with `vector-effect="non-scaling-stroke"`, 45°.
- Clearspace: `1×` the blue square's rendered edge (≈ 442 viewBox units) around the lockup.
- During the reveal, the pen is the only element allowed inside the clearspace. After the settle, the clearspace is empty.

## 6. Variants

### 6.1 Reveal — first load / splash (2.40s)

| Time | Beat | Motion |
|---|---|---|
| 0.00–0.85 | Mark written | Pen sweeps 45° top-left → bottom-right; ink reveals behind it |
| 0.80–0.95 | Full stop | Pen fades; blue square masks in from its top-left corner |
| 0.95–1.15 | Divider | `scaleY 0 → 1`, origin center |
| 1.05–1.70 | Wordmark | Per-letter clip reveal, 30 ms stagger, 0.35 s each |
| 1.70–2.00 | Hold | Stillness |
| 2.00–2.40 | Exit | Paper-colored 45° mask covers viewport, page revealed underneath |

- One per session (`sessionStorage` gate).
- Skip on pointerdown / keydown / Escape; hard max 2.4s.
- Reduced motion: static mark, 150 ms fade out, no sweep.

### 6.2 Loader — determinate

- The pen edge **is** the progress indicator. Progress `0 → 1` drives the mask `0 → 1`; the pen travels with it.
- Square stays hidden until `p ≥ 0.92`, then masks in over `0.15s`.
- At `p = 1`: finish the mark, divider + wordmark in `0.4s`, exit in `0.3s`.
- Minimum visible `0.4s`; if progress completes sooner, hold to `0.4s` and finish.
- `role="progressbar"`, `aria-valuemin/max/now`, `aria-live="polite"`.
- If no real progress exists, use indeterminate — never fake a number.

### 6.3 Loader — indeterminate (1.8s cycle)

- The blue square is the stable anchor; the monoline breathes around it.
- `0.00–0.75` pen sweeps `0 → 0.62` (out)
- `0.75–0.95` hold
- `0.95–1.35` mask retreats `0.62 → 0` (in), ink erases
- `1.35–1.55` blank hold, square only
- `1.55–1.80` pen re-enters for the next cycle

Square gets a subtle opacity pulse (`1 → 0.85 → 1`, Tier 3) but no scale. `role="status"` + visually hidden "Loading". After 5s, show "Still loading…" and keep the square only.

### 6.4 Page transition (optional v2)

- Out `0.45s`: wordmark clips out, divider collapses, mark masks out, then a 45° paper overlay covers the viewport.
- In `0.45s`: reverse; new page crossfades under the overlay.
- No spin. Focus restored to the new page.

### 6.5 Inline loader

- `0.6s` pen sweep over a 16–24px mark; square lands; static end frame.
- Reduced: static mark + 200 ms opacity pulse.
- No wordmark.

## 7. Tokens

`src/tokens/motion.ts` / `motion.css`:

```ts
export const motion = {
  duration: { micro: 0.2, base: 0.4, macro: 0.8, reveal: 2.4 },
  ease: {
    out: "cubic-bezier(0.22, 1, 0.36, 1)",
    in: "cubic-bezier(0.4, 0, 1, 1)",
  },
  stagger: 0.03,
  hold: 0.3,
  pen: { width: 2, angle: 45 },
} as const;
```

CSS custom properties mirror the same values so CSS-only variants stay in sync.

## 8. Accessibility (tiered, not a kill switch)

| Motion | Tier | Reduced behavior |
|---|---|---|
| Pen sweep / mask reveal | 1 | Remove; show static mark |
| 45° page mask | 1 | Remove; instant cut or 150 ms fade |
| Wordmark translate/clip | 2 | 150 ms opacity fade |
| Divider scale | 2 | Instant, or 150 ms fade |
| Opacity / color / focus ring | 3 | Keep |
| Loader presence | 3 | Keep, static mark + ≤200 ms pulse |

- Global safety net uses `0.01ms` (not `0s`) and `animation-iteration-count: 1`.
- Gate JS with `gsap.matchMedia()` and a `change` listener so OS toggles apply live.
- Intro: `aria-hidden`, session gate, skip control, focus moved to main content after exit.
- Loaders: `role="status"` / `role="progressbar"`, `aria-live="polite"`, no percentage spam.
- No layout shift: reserve the lockup box's aspect ratio.
- Auto-motion lasting >5s gets a pause control or downgrades to a static mark.

## 9. Implementation

- **Files**
  - `src/tokens/motion.ts` + `src/tokens/motion.css`
  - `src/components/brand/markMotion.tsx` — the clip/pen SVG overlay
  - `src/components/brand/LogoReveal.tsx`
  - `src/components/brand/LogoLoader.tsx` (`mode="determinate" | "indeterminate"`)
  - `src/components/brand/InlineLogoLoader.tsx`
  - `src/hooks/useReducedMotion.ts`
  - `src/lib/introGate.ts` (`dna.introSeen`)
- **Runtime:** inline SVG only (no `<img>`); GSAP timeline; `@gsap/react` `useGSAP` with scope + cleanup. Add `gsap` and `@gsap/react` when implementing.
- **Mask:** `clipPathUnits="userSpaceOnUse"` with a rotated rect; the pen is a sibling rendered at the same edge, driven by the same timeline position so they never drift.
- **Final frame:** once the reveal completes, the overlay is the exact static `Monogram` + `Wordmark`; the clip is fully open and the pen is gone. The header wordmark is the handoff state.
- **Performance:** animate `clip-path`, `opacity`, `transform` only; no filters; one compositor layer; no per-frame path math.
- **Progress source:** boot uses a min-duration reveal; route/data loading uses the real promise; unknown → indeterminate.

## 10. Verification

- Dev harness at `/motion` (or a standalone `motion.html`) with `?variant=reveal|loader-det|loader-ind|inline&t=N&reduce=1`.
- Freeze via `tl.pause(); tl.seek(N)`, or negative `animation-delay` for CSS.
- Screenshot start / mid / end and the reduced path for every variant (agent-browser).
- Checks: end frame is the exact mark; no half-drawn ink; no clipped geometry; clearspace clean; no layout shift; reduced path has no Tier-1 motion; no console errors; `npm run lint` and `npm run build` pass.

## 11. Open decisions

1. **Progress source** for the determinate loader: real route/data progress, or a min-duration splash only?
2. **v1 scope:** reveal + both loaders first, with page transitions in v2?
3. **Intro frequency:** once per session (recommended) or every full load?
4. **Wordmark:** per-letter clip (recommended) or a single-word mask?
5. **Page transitions:** in scope now, or defer until routing exists?
6. **Sound-logo:** none for now. If added later, the square lands on the sonic peak.
