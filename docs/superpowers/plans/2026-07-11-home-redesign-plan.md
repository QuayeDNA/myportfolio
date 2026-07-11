# Home Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the bento-grid home page with a ledger-based Home, add Works and About pages, redesign NavBar to inline top nav with Skills dropdown.

**Architecture:** Existing data layer (`src/data/content.ts`) provides all project data. New `getFeaturedProjects()` and `getAllProjects()` functions serve Home and Works pages. NavBar uses existing `nav.css` primitives plus new dropdown CSS. MainLayout wraps content in a centered 900px `.page` container.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, React Router, existing CSS token system in `src/tokens/*.css`

## Global Constraints

- All CSS classes must use DESIGN.md tokens (`--font-display`, `--font-mono`, `--ground`, `--text`, `--accent`, `--rule-width`, `--space-*`, `--muted-opacity`) — no `--color-*` or `--font-sans`
- No SVG icons anywhere (theme toggle uses mono text, not sun/moon SVGs)
- No `lucide-react` imports
- `aria-current="page"` on active nav links only (not on the nav-mark brand link)
- Skills dropdown: no shadows, no rounded corners, rule-divider items
- `npx tsc --noEmit` must pass after every task

---

### Task 1: Add `.page` and `.section-label` primitives to base.css

**Files:**
- Modify: `src/tokens/base.css:19` (before the `--space-xl` closing rule)

- [ ] **Step 1: Add `.page` and `.section-label` classes**

```css
/* ───────── Page wrapper ───────── */
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem var(--space-xl);
}

/* ───────── Section headers ───────── */
.section-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: var(--muted-opacity);
  margin-bottom: var(--space-sm);
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/tokens/base.css
git commit -m "feat(tokens): add .page and .section-label primitives"
```

---

### Task 2: Add getAllProjects() and getFeaturedProjects() to data layer

**Files:**
- Modify: `src/data/content.ts:581-583`

- [ ] **Step 1: Add helper functions after `getProjects`**

```typescript
export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/data/content.ts
git commit -m "feat(data): add getAllProjects and getFeaturedProjects helpers"
```

---

### Task 3: Refactor MainLayout — NavBar at top inside .page wrapper

**Files:**
- Modify: `src/layouts/MainLayout.tsx`

- [ ] **Step 1: Rewrite MainLayout.tsx**

Replace the entire file:

```tsx
import { NavBar } from "@/components/NavBar/NavBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh bg-ground text-text">
      <div className="page">
        <NavBar />
        <main>{children}</main>
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/layouts/MainLayout.tsx
git commit -m "refactor(layout): move NavBar to top inside .page wrapper"
```

---

### Task 4: Rewrite NavBar — inline top nav with Skills dropdown

**Files:**
- Modify: `src/components/NavBar/NavBar.tsx` (full rewrite)
- Modify: `src/components/NavBar/NavBar.css` (remove floating-rail styles, add dropdown)

- [ ] **Step 1: Rewrite NavBar.css**

Replace the entire file with:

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

- [ ] **Step 2: Rewrite NavBar.tsx**

Replace the entire file:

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

- [ ] **Step 3: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 4: Commit**

```bash
git add src/components/NavBar/NavBar.tsx src/components/NavBar/NavBar.css
git commit -m "feat(nav): rewrite as inline top nav with Skills dropdown"
```

---

### Task 5: Rewrite Home page — hero + featured works

**Files:**
- Modify: `src/pages/ProfilePage.tsx` (full rewrite)

- [ ] **Step 1: Rewrite ProfilePage.tsx**

Replace the entire file:

```tsx
import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getFeaturedProjects } from "../data/content";

export const ProfilePage = () => {
  usePageMeta("Home");
  const featured = getFeaturedProjects();

  const modeLabel: Record<string, string> = {
    "game-dev": "Game Dev",
    "graphic-design": "Graphic Design",
    "software-dev": "Software Dev",
  };

  return (
    <PageReveal title="DNA-STUDIOS">
      {/* Hero */}
      <section style={{ minHeight: "min(60vh, 32rem)" }} className="flex flex-col justify-end">
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
          DAVID QUAYE
        </h1>
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.15em] mt-2 text-text opacity-[var(--muted-opacity)] transition-colors duration-200 ease-[ease] hover:text-accent">
          DEVELOPER &amp; DESIGNER
        </p>
      </section>

      {/* Featured work */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Featured work</p>
        {featured.length === 0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : (
          featured.map((project, i) => {
            const label = modeLabel[project.mode] || project.mode;
            return (
              <Link key={project._id} to="#" className="no-underline">
                <article className="ledger-row">
                  <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 className="ledger-title">{project.title}</h3>
                    <div className="ledger-meta">
                      {label}
                      {project.technologies.length > 0 && (
                        <> — {project.technologies.slice(0, 3).join(" — ")}</>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            );
          })
        )}
      </section>
    </PageReveal>
  );
};
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/pages/ProfilePage.tsx
git commit -m "feat(home): replace BentoGrid with hero + featured works ledger"
```

---

### Task 6: Create WorksPage — all projects

**Files:**
- Create: `src/pages/WorksPage.tsx`

- [ ] **Step 1: Create WorksPage.tsx**

```tsx
import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getAllProjects } from "../data/content";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

export function WorksPage() {
  usePageMeta("Works");
  const all = getAllProjects();

  return (
    <PageReveal title="WORKS">
      <section>
        <p className="section-label">All work</p>
        {all.length === 0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : (
          all.map((project, i) => {
            const label = modeLabel[project.mode] || project.mode;
            return (
              <Link key={project._id} to="#" className="no-underline">
                <article className="ledger-row">
                  <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 className="ledger-title">{project.title}</h3>
                    <div className="ledger-meta">
                      {label}
                      {project.technologies.length > 0 && (
                        <> — {project.technologies.slice(0, 3).join(" — ")}</>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            );
          })
        )}
      </section>
    </PageReveal>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/pages/WorksPage.tsx
git commit -m "feat(works): add WorksPage with all-project ledger"
```

---

### Task 7: Create AboutPage

**Files:**
- Create: `src/pages/AboutPage.tsx`

- [ ] **Step 1: Create AboutPage.tsx**

```tsx
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { profile } from "../data/content";

export function AboutPage() {
  usePageMeta("About");

  return (
    <PageReveal title="ABOUT">
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">About</p>
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2rem,6vw,4rem)] text-text mt-4 mb-6">
          {profile.name}
        </h1>
        <p className="font-display text-base text-text opacity-[var(--muted-opacity)] leading-relaxed max-w-[600px]">
          {profile.bio?.[0]?.children?.[0]?.text || "Full-stack developer and UI/UX designer."}
        </p>
      </section>

      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Contact</p>
        <div className="font-mono text-sm text-text mt-4 space-y-2">
          {profile.email && <p>{profile.email}</p>}
          {profile.location && <p className="opacity-[var(--muted-opacity)]">{profile.location}</p>}
        </div>
      </section>
    </PageReveal>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/pages/AboutPage.tsx
git commit -m "feat(about): add AboutPage"
```

---

### Task 8: Update App.tsx routing

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Add imports and routes for WorksPage and AboutPage**

Edit `src/App.tsx`:

Add imports after `import { ProfilePage }`:
```typescript
import { WorksPage } from "@/pages/WorksPage";
import { AboutPage } from "@/pages/AboutPage";
```

Add routes after the `/` route:
```typescript
<Route path="/works" element={<WorksPage />} />
<Route path="/about" element={<AboutPage />} />
```

- [ ] **Step 2: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "feat(routes): add /works and /about routes"
```

---

### Task 9: Delete BentoGrid files and remove outdated css source reference

**Files:**
- Delete: `src/components/landing/BentoGrid.tsx`
- Delete: `src/components/landing/BentoGrid.css`
- Modify: `src/index.css` — remove `@source "../components/landing"` if it exists (it was `@source "../ComingSoonHero"` previously, check current file)

- [ ] **Step 1: Delete BentoGrid files**

```bash
Remove-Item -LiteralPath "src/components/landing/BentoGrid.tsx"
Remove-Item -LiteralPath "src/components/landing/BentoGrid.css"
```

- [ ] **Step 2: Check index.css for stale @source**

Read `src/index.css` and verify no `@source` points to `landing/` or `ComingSoonHero/`. If there's a stale reference, remove it.

- [ ] **Step 3: Verify TypeScript**

Run: `npx tsc --noEmit`
Expected: No output (clean)

- [ ] **Step 4: Commit**

```bash
git add src/components/landing/BentoGrid.tsx src/components/landing/BentoGrid.css src/index.css
git commit -m "cleanup: remove BentoGrid, remove stale @source from index.css"
```
