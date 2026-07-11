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
