import { cn } from "../../lib/utils";

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "inline" | "underline" | "button";
}

export function Link({ variant = "inline", className, children, ...props }: LinkProps) {
  return (
    <a
      data-variant={variant}
      className={cn(
        "font-mono text-sm uppercase tracking-wider",
        "transition-colors duration-200",

        "data-[variant=inline]:text-accent",
        "data-[variant=inline]:hover:text-[var(--color-accent-hover)]",

        "data-[variant=underline]:text-text",
        "data-[variant=underline]:border-b-2 data-[variant=underline]:border-accent",
        "data-[variant=underline]:hover:text-accent",

        "data-[variant=button]:inline-flex data-[variant=button]:items-center",
        "data-[variant=button]:px-4 data-[variant=button]:py-2",
        "data-[variant=button]:border-2 data-[variant=button]:border-accent",
        "data-[variant=button]:text-accent",
        "data-[variant=button]:hover:bg-accent data-[variant=button]:hover:text-text",

        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
