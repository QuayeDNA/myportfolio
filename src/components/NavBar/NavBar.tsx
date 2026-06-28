import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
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

  const railRef = useRef<HTMLElement>(null);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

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
        <nav className="flex flex-col gap-1">
          {navItems.map((item, i) => (
            <div
              key={item.to}
              className="csh-overlay-item"
              style={{ transitionDelay: isOpen ? `${i * 40}ms` : "0ms" }}
            >
              <NavLink
                to={item.to}
                end={item.end}
                variant="pill"
                className="!text-2xl !border-0 !py-2 w-full block"
                onClick={close}
              >
                {item.label}
              </NavLink>
            </div>
          ))}
        </nav>

        <div
          className="csh-overlay-item flex gap-2 mt-3 pt-3 border-t-2 border-border"
          style={{ transitionDelay: isOpen ? `${navItems.length * 40}ms` : "0ms" }}
        >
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
