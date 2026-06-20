import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import { contact, navLinks } from "../../data/portfolioData";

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
          {contact.locationShort} . Est. {contact.established}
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
            {contact.name.toUpperCase()}
          </NavLink>
          <span aria-hidden="true" className="hidden h-[1px] flex-1 bg-ink md:block" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          {contact.shortTitle} . Portfolio
        </p>
      </div>

      <nav className="flex flex-wrap justify-center border-t border-ink">
        {navLinks.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                "nav-link-hover border-r border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors duration-150 first:border-l focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                isActive ? "bg-ink text-paper" : "bg-paper text-ink hover:text-accent",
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
