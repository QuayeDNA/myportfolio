import { useState, useRef, useEffect, useCallback } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { Monogram } from "../brand/Monogram";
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

// Sharp and quick, no bounce, matching the guillotine-style reveal
// used elsewhere in the system rather than a soft app-menu slide.
const OVERLAY_TRANSITION = { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const };

const overlayVariants = {
  collapsed: { clipPath: "inset(0% 0% 100% 0%)" },
  expanded: { clipPath: "inset(0% 0% 0% 0%)" },
};

const listVariants = {
  collapsed: {},
  expanded: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
};

const rowVariants = {
  collapsed: { opacity: 0, y: 10 },
  expanded: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= breakpoint
  );

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [breakpoint]);

  return isMobile;
}

export function NavBar() {
  const { theme, setTheme } = useTheme();
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSkillsOpen, setMobileSkillsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const isMobile = useIsMobile();

  const closeDesktopDropdown = useCallback(() => setDesktopDropdownOpen(false), []);

  // Desktop popover: close on Escape / click-outside.
  useEffect(() => {
    if (!desktopDropdownOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDesktopDropdown();
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        closeDesktopDropdown();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [desktopDropdownOpen, closeDesktopDropdown]);

  // Full-screen mobile menu: close on Escape, lock body scroll while open.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Don't let an accordion left open on mobile carry over if the
  // viewport crosses the breakpoint mid-session.
  useEffect(() => {
    setMobileSkillsOpen(false);
    setDesktopDropdownOpen(false);
  }, [isMobile]);

  // Show nav border after scrolling past the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isActive(path: string): boolean {
    return location.pathname === path;
  }

  function closeMobileMenu() {
    setMobileOpen(false);
    setMobileSkillsOpen(false);
  }

  return (
    <nav className="nav" ref={navRef} data-scrolled={scrolled || undefined}>
      <div className="nav-header">
        <NavLink
          to="/"
          className="nav-mark"
          aria-label="DNA-Studios home"
          onClick={closeMobileMenu}
        >
          <Monogram className="nav-monogram" />
        </NavLink>

        {/* Desktop links */}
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
              onClick={() => setDesktopDropdownOpen((v) => !v)}
              aria-expanded={desktopDropdownOpen}
            >
              Skills
              <motion.span
                className="icon-swap"
                animate={{ rotate: desktopDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <ChevronDown size={14} strokeWidth={2.5} />
              </motion.span>
            </button>
            <AnimatePresence>
              {desktopDropdownOpen && (
                <motion.div
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  {skillItems.map((item, i) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end
                      className="dropdown-item"
                      aria-current={isActive(item.to) ? "page" : undefined}
                      onClick={closeDesktopDropdown}
                    >
                            {String(navItems.length + 1).padStart(2, "0")}.{i + 1} · {item.label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
          <li>
            <button
              className="nav-link"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "dark" : "light"}
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="nav-mobile-toggle nav-link"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "menu"}
              className="icon-swap"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.15 }}
            >
              {mobileOpen ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Full-screen mobile menu: an "index page" built from the same
          index-number + big-title pattern as the project ledger, not a
          shrunk-down copy of the desktop list. */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <motion.div
            key="mobile-overlay"
            className="nav-mobile-overlay"
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            variants={overlayVariants}
            transition={OVERLAY_TRANSITION}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="nav-mobile-header">
              <NavLink
                to="/"
                className="nav-mark"
                aria-label="DNA-Studios home"
                onClick={closeMobileMenu}
              >
                <Monogram className="nav-monogram" />
              </NavLink>
              <button
                className="nav-mobile-toggle nav-link"
                style={{ display: "block" }}
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                <X size={22} strokeWidth={2.5} />
              </button>
            </div>

            <motion.ul
              className="nav-mobile-list"
              variants={listVariants}
              initial="collapsed"
              animate="expanded"
            >
              {navItems.map((item, i) => (
                <motion.li key={item.to} className="nav-mobile-row" variants={rowVariants}>
                  <NavLink
                    to={item.to}
                    end
                    className="nav-mobile-link"
                    aria-current={isActive(item.to) ? "page" : undefined}
                    onClick={closeMobileMenu}
                  >
                    <span className="nav-mobile-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="nav-mobile-title">{item.label}</span>
                    <span />
                  </NavLink>
                </motion.li>
              ))}

              <motion.li className="nav-mobile-row" variants={rowVariants}>
                <button
                  className="nav-mobile-trigger"
                  onClick={() => setMobileSkillsOpen((v) => !v)}
                  aria-expanded={mobileSkillsOpen}
                  aria-controls="mobile-skills-panel"
                >
                  <span className="nav-mobile-index">{String(navItems.length + 1).padStart(2, "0")}</span>
                  <span className="nav-mobile-title">Skills</span>
                  <motion.span
                    className="nav-mobile-chevron"
                    animate={{ rotate: mobileSkillsOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <ChevronDown size={18} strokeWidth={2.5} />
                  </motion.span>
                </button>

                {/* Real inline accordion: grid-template-rows 0fr -> 1fr,
                    no floating popover and no JS height measurement. */}
                <div
                  id="mobile-skills-panel"
                  className="nav-mobile-subgrid"
                  data-expanded={mobileSkillsOpen}
                >
                  <div className="nav-mobile-subgrid-inner">
                    <ul className="nav-mobile-sublist">
                      {skillItems.map((item, i) => (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            end
                            className="nav-mobile-sublink"
                            aria-current={isActive(item.to) ? "page" : undefined}
                            onClick={closeMobileMenu}
                          >
                      {String(navItems.length + 1).padStart(2, "0")}.{i + 1} · {item.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>

              <motion.li className="nav-mobile-row" variants={rowVariants}>
                <button
                  className="nav-mobile-trigger"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  <span className="nav-mobile-index">
                    {String(navItems.length + 2).padStart(2, "0")}
                  </span>
                  <span className="nav-mobile-title">
                    {theme === "dark" ? "Dark mode" : "Light mode"}
                  </span>
                  <span />
                </button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}