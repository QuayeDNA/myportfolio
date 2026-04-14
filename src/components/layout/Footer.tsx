import { NavLink } from "react-router-dom";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-ink bg-paper text-ink">
      <div className="page px-6 py-8 md:px-8">
        <div className="grid gap-8 border-2 border-ink p-6 md:grid-cols-[1.2fr_1fr] md:p-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              DNA-Portfolio
            </p>
            <p className="font-display text-2xl font-black leading-2xl text-ink">
              David Quaye
            </p>
            <p className="max-w-xl font-body text-base leading-base text-ink-muted">
              Full-Stack Developer and Designer crafting editorial-grade digital products.
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
              Navigate
            </p>
            <nav className="flex flex-wrap gap-2">
              {links.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="border border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-ink pt-3">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Accra, Ghana
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Copyright {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
