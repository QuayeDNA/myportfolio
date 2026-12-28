import { NavLink as RRNavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

interface NavLinkProps {
  to: string;
  end?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function NavLink({
  to,
  end,
  children,
  className,
  onClick,
}: NavLinkProps) {
  return (
    <RRNavLink
      to={to}
      end={end}
      onClick={onClick}
      className={cn("nav-link", className)}
    >
      {children}
    </RRNavLink>
  );
}
