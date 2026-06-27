import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useMode, type Mode } from "../../contexts/ModeContext";
import { useTheme } from "../../contexts/ThemeContext";
import { NavLink } from "../ui/NavLink";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Divider } from "../ui/Divider";
import "./NavBar.css";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/education", label: "Learn" },
  { to: "/experience", label: "Work" },
  { to: "/projects", label: "Play" },
  { to: "/contact", label: "Contact" },
  { to: "/blog", label: "Blog" },
  { to: "/resume", label: "CV" },
];

const modes: { value: Mode; color: string }[] = [
  { value: "game-dev", color: "#7ab84d" },
  { value: "graphic-design", color: "#d4943a" },
  { value: "software-dev", color: "#5a8dbc" },
];

export function NavBar() {
  const { mode, setMode } = useMode();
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
      {/* ---- Always-visible row: logo + single toggle, same on every breakpoint ---- */}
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

      {/* ---- Expanding panel: grows upward out of the row above, same width as the rail ---- */}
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

        <Divider weight="sm" />

        <div className="flex items-center gap-4 pt-4">
          <div className="flex items-center gap-2">
            {modes.map((m) => (
              <button
                key={m.value}
                className="csh-mode-dot !w-5 !h-5"
                data-active={mode === m.value ? "true" : "false"}
                style={
                  {
                    backgroundColor: m.color,
                    "--color-glow": m.color,
                  } as React.CSSProperties
                }
                onClick={() => setMode(m.value)}
                aria-label={`${m.value} mode`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <Icon icon={theme === "dark" ? Sun : Moon} size={20} />
          </Button>
        </div>
      </div>
    </footer>
  );
}