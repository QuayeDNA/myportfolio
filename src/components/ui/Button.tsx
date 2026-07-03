import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "solid",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      data-variant={variant}
      data-size={size}
      className={cn(
        "inline-flex items-center justify-center",
        "font-mono text-sm uppercase tracking-wider",
        "border-2",
        "transition-all duration-200",
        "cursor-pointer",
        "disabled:opacity-40 disabled:pointer-events-none",

        "data-[variant=solid]:bg-accent",
        "data-[variant=solid]:text-text",
        "data-[variant=solid]:border-accent",
        "data-[variant=solid]:hover:bg-[var(--color-accent-hover)]",

        "data-[variant=outline]:bg-transparent",
        "data-[variant=outline]:text-accent",
        "data-[variant=outline]:border-accent",
        "data-[variant=outline]:hover:bg-accent",
        "data-[variant=outline]:hover:text-text",

        "data-[variant=ghost]:bg-transparent",
        "data-[variant=ghost]:text-text-muted",
        "data-[variant=ghost]:border-transparent",
        "data-[variant=ghost]:hover:text-accent",
        "data-[variant=ghost]:hover:border-accent",

        "data-[size=sm]:text-xs data-[size=sm]:px-3 data-[size=sm]:py-1.5",
        "data-[size=md]:text-sm data-[size=md]:px-5 data-[size=md]:py-2.5",
        "data-[size=lg]:text-base data-[size=lg]:px-7 data-[size=lg]:py-3.5",

        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
