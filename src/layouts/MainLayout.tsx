import { NavLink } from "react-router-dom";

interface MainLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { to: "/", label: "Profile" },
  { to: "/education", label: "Education" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
  { to: "/blog", label: "Blog" },
  { to: "/resume", label: "Resume" },
];

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-surface text-text">
      <nav className="border-b-2 border-border bg-surface-elevated px-4 py-3 flex gap-4 overflow-x-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `px-3 py-1.5 text-sm font-mono uppercase tracking-wider transition-colors duration-200 border-2 ${
                isActive
                  ? "bg-accent text-surface border-accent"
                  : "text-text-muted border-transparent hover:text-accent hover:border-accent"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <main className="p-6">{children}</main>
    </div>
  );
};
