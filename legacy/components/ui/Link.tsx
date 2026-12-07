import { cn } from "../../lib/utils";

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "inline" | "btn";
}

export function Link({ variant = "inline", className, children, ...props }: LinkProps) {
  return (
    <a
      className={cn(
        variant === "btn"
          ? "btn"
          : "font-mono text-sm uppercase tracking-wider text-accent transition-colors duration-200 hover:text-accent",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
