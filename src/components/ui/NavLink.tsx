import { NavLink as RRNavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

interface NavLinkProps {
  to: string;
  end?: boolean;
  variant?: "pill" | "ghost";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function NavLink({
  to,
  end,
  variant = "ghost",
  children,
  className,
  onClick,
}: NavLinkProps) {
  return (
    <RRNavLink
      to={to}
      end={end}
      data-variant={variant}
      onClick={onClick}
      className={cn(
        "font-display uppercase tracking-wide transition-all duration-200",
        "border-2",

        "data-[variant=pill]:px-4 data-[variant=pill]:py-1.5",
        "data-[variant=pill]:aria-[current=page]:bg-accent",
        "data-[variant=pill]:aria-[current=page]:text-surface",
        "data-[variant=pill]:aria-[current=page]:border-accent",
        "data-[variant=pill]:text-text-muted",
        "data-[variant=pill]:border-transparent",
        "data-[variant=pill]:hover:text-accent",
        "data-[variant=pill]:hover:border-accent",

        "data-[variant=ghost]:aria-[current=page]:text-accent",
        "data-[variant=ghost]:text-text-muted",
        "data-[variant=ghost]:border-transparent",
        "data-[variant=ghost]:hover:text-accent",

        className,
      )}
    >
      {children}
    </RRNavLink>
  );
}
