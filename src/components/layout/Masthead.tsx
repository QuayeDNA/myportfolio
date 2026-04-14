import { useMemo } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Profile" },
  { to: "/projects", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/blog", label: "Blog" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
];

export function Masthead() {
  const fullDate = useMemo(() => {
    const now = new Date();
    return now
      .toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      .toUpperCase();
  }, []);

  return (
    <header className="border-b-2 border-ink bg-paper text-ink">
      <div className="flex items-start justify-between border-b border-ink px-6 pb-2 pt-2.5 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          Accra, Ghana . Est. 2019
        </p>
        <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          {fullDate}
        </p>
      </div>

      <div className="px-6 pb-2 pt-3 text-center md:px-8">
        <div className="flex items-center justify-center gap-6 md:gap-8">
          <span aria-hidden="true" className="hidden h-[1px] flex-1 bg-ink md:block" />
          <NavLink
            to="/"
            end
            className="relative z-10 bg-paper px-3 font-display text-hero font-black leading-hero tracking-tight md:px-6"
          >
            DAVID QUAYE
          </NavLink>
          <span aria-hidden="true" className="hidden h-[1px] flex-1 bg-ink md:block" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          Full-Stack Developer, Game Dev & Designer . Portfolio
        </p>
      </div>

      <nav className="flex flex-wrap justify-center border-t border-ink">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              [
                "border-r border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors duration-150 first:border-l",
                isActive ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink hover:text-paper",
              ].join(" ")
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
