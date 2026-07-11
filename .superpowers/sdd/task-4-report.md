# Task 4: Rewrite NavBar — inline top nav with Skills dropdown

**Status:** ✅ Complete

**Commit:** `fdd645a`

## Summary

- Replaced `src/components/NavBar/NavBar.tsx` — removed all SVG icon components (`MenuIcon`, `CloseIcon`, `SunIcon`, `MoonIcon`, `MailIcon`), the `csh-rail` bottom-rail layout with card-grid overlay, stagger animation logic, and discipline color cards
- Replaced `src/components/NavBar/NavBar.css` — removed all `.csh-*` floating-rail styles (420ms expand animation, per-card color identities, contact slide animation, hover flex transitions)
- New NavBar uses the existing `.nav`/`.nav-mark`/`.nav-links`/`.nav-link` primitives from `tokens/nav.css`
- Added `.nav-dropdown` / `.dropdown-menu` / `.dropdown-item` styles for the Skills subnav
- Theme toggle is mono text ("dark" / "light") — no icons
- Nav links: Work, About, Contact + Skills dropdown (Game Dev, Graphic Design, Software Dev)
- `aria-current="page"` via `isActive()` path comparison
- **`npx tsc --noEmit`** — clean (no errors)

## Concerns

None — matches the brief exactly.
