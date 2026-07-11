# Task 4: Rewrite NavBar — inline top nav with Skills dropdown

**Files:**
- Rewrite: `src/components/NavBar/NavBar.tsx`
- Rewrite: `src/components/NavBar/NavBar.css`

## Context

The current NavBar is a floating bottom rail with card-grid overlay, SVG icons, and color-coded discipline cards. This task replaces it with a simple inline top nav matching the PREVIEW.html reference design.

Task 3 (MainLayout) already moved NavBar from bottom to top inside `.page`. This task fills in the actual NavBar content.

## Requirements

### NavBar.css

Replace with dropdown-only styles (the base `.nav`/`.nav-mark`/`.nav-links`/`.nav-link` styles already exist in `tokens/nav.css`):

```css
/* ============================================================
   NavBar — inline top nav matching PREVIEW.html
   .nav / .nav-mark / .nav-links / .nav-link live in tokens/nav.css
   This file only adds the Skills dropdown styles.
   ============================================================ */

/* ---- Skills dropdown ---- */
.nav-dropdown {
  position: relative;
}

.nav-dropdown-trigger {
  cursor: pointer;
  background: none;
  border: none;
  font: inherit;
  color: inherit;
  padding: 0;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  z-index: 50;
  min-width: 180px;
  background: var(--ground);
  border: var(--rule-width-hairline) solid var(--text);
  padding: 0;
}

.dropdown-item {
  display: block;
  padding: var(--space-xs) var(--space-sm);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text);
  text-decoration: none;
  transition: color 200ms ease;
  border-bottom: var(--rule-width-hairline) solid var(--text);
}

.dropdown-item:last-child {
  border-bottom: none;
}

.dropdown-item:hover {
  color: var(--accent);
}

.dropdown-item[aria-current="page"] {
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .dropdown-item {
    transition: none;
  }
}
```

### NavBar.tsx

Replace with:

```tsx
import { useState, useRef, useEffect, useCallback } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";
import "./NavBar.css";

const navItems = [
  { to: "/works", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const skillItems = [
  { to: "/game-dev", label: "Game Dev" },
  { to: "/graphic-design", label: "Graphic Design" },
  { to: "/software-dev", label: "Software Dev" },
] as const;

export function NavBar() {
  const { theme, setTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const location = useLocation();

  const closeDropdown = useCallback(() => setDropdownOpen(false), []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDropdown();
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        closeDropdown();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [dropdownOpen, closeDropdown]);

  function isActive(path: string): boolean {
    return location.pathname === path;
  }

  return (
    <nav className="nav">
      <NavLink to="/" className="nav-mark">
        DNA-Studios —
      </NavLink>

      <div className="flex items-center gap-4">
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end
                className="nav-link"
                aria-current={isActive(item.to) ? "page" : undefined}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="nav-dropdown" ref={dropdownRef}>
            <button
              className="nav-link nav-dropdown-trigger"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
            >
              Skills {dropdownOpen ? "▲" : "▼"}
            </button>
            {dropdownOpen && (
              <div className="dropdown-menu">
                {skillItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end
                    className="dropdown-item"
                    aria-current={isActive(item.to) ? "page" : undefined}
                    onClick={closeDropdown}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </li>
          <li>
            <button
              className="nav-link"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "light" : "dark"}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
```

## Key design constraints
- No SVG icons (theme toggle uses mono text)
- No box-shadow or rounded corners on dropdown
- Dropdown items separated by rule-width-hairline
- `aria-current="page"` via `isActive()` path comparison
- Nav-mark "DNA-Studios —" has NO aria-current

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add src/components/NavBar/NavBar.tsx src/components/NavBar/NavBar.css
git commit -m "feat(nav): rewrite as inline top nav with Skills dropdown"
```
