import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X, Sun, Moon, Mail } from "lucide-react";
import { cn } from "../../lib/utils";
import { useTheme } from "../../contexts/ThemeContext";
import { NavLink } from "../ui/NavLink";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import "./NavBar.css";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/game-dev", label: "Game Dev" },
  { to: "/graphic-design", label: "Graphic Design" },
  { to: "/software-dev", label: "Software Dev" },
];

export function NavBar() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const railRef = useRef<HTMLElement>(null);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);
  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    if (!isOpen) {
      clearTimers();
      setHighlightIndex(-1);
      return;
    }

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqHover = window.matchMedia("(hover: hover)");
    if (mqReduce.matches || mqHover.matches) return;

    const staggerEnd = 500 + navItems.length * 40;
    const startTimer = setTimeout(() => {
      for (let i = 0; i < navItems.length; i++) {
        const t = setTimeout(() => setHighlightIndex(i), i * 1500);
        timersRef.current.push(t);
      }
    }, staggerEnd);
    timersRef.current.push(startTimer);

    return () => {
      clearTimers();
      setHighlightIndex(-1);
    };
  }, [isOpen, clearTimers]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) return;
    const onClick = (e: MouseEvent) => {
      if (railRef.current && !railRef.current.contains(e.target as Node)) {
        close();
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [isOpen, close]);

  return (
    <footer className="csh-rail" data-open={isOpen ? "true" : "false"} ref={railRef}>
      <div className="csh-rail-row">
        <NavLink to="/" end variant="ghost" className="text-xl tracking-tight" onClick={close}>
          <span className="font-display font-bold text-[var(--color-accent)]">DNA</span>
        </NavLink>

        <Button
          variant="ghost"
          size="sm"
          onClick={toggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          <Icon icon={isOpen ? X : Menu} size={22} />
        </Button>
      </div>

      <div className="csh-rail-panel">
        <nav className="csh-nav-grid">
          {navItems.reduce<React.ReactNode[][]>((rows, item, i) => {
            if (i % 2 === 0) rows.push([]);
            rows[rows.length - 1].push(
              <div
                key={item.to}
                className={cn("csh-overlay-item", highlightIndex === i && "csh-overlay-item--hovered")}
                data-card={item.label.toLowerCase().replace(/\s+/g, "-")}
                style={{ transitionDelay: isOpen ? `${i * 40}ms` : "0ms" }}
              >
                <NavLink
                  to={item.to}
                  end={item.end}
                  variant="ghost"
                  className="csh-nav-card"
                  onClick={close}
                >
                  {item.label}
                </NavLink>
              </div>
            );
            return rows;
          }, []).map((row, ri) => (
            <div key={ri} className="csh-nav-row">
              {row}
            </div>
          ))}
        </nav>

        <div
          className="csh-overlay-item csh-footer-row flex items-center justify-between mt-4 pt-3 border-t-2 border-border"
          style={{ transitionDelay: isOpen ? `${navItems.length * 40}ms` : "0ms" }}
        >
          <NavLink to="/contact" variant="ghost" className="flex items-center gap-1.5 text-2xl leading-none" onClick={close}>
            <Mail size={24} className="block" />
            <span className="csh-contact-label block">Contact</span>
          </NavLink>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Icon icon={theme === "dark" ? Sun : Moon} size={18} />
          </Button>
        </div>
      </div>
    </footer>
  );
}
