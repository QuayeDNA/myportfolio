import { cn } from "../../lib/utils";

interface BadgeProps {
  variant?: "default" | "accent" | "outline";
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "default",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      data-variant={variant}
      className={cn(
        "inline-flex items-center",
        "font-mono text-xs uppercase tracking-wider",
        "px-2.5 py-1 leading-none",

        "data-[variant=default]:bg-surface-elevated",
        "data-[variant=default]:text-text-muted",
        "data-[variant=default]:border data-[variant=default]:border-border",

        "data-[variant=accent]:bg-accent",
        "data-[variant=accent]:text-text",
        "data-[variant=accent]:border data-[variant=accent]:border-accent",

        "data-[variant=outline]:bg-transparent",
        "data-[variant=outline]:text-accent",
        "data-[variant=outline]:border data-[variant=outline]:border-accent",

        className,
      )}
    >
      {children}
    </span>
  );
}
