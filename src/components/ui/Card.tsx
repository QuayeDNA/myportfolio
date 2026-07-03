import { cn } from "../../lib/utils";

interface CardProps {
  variant?: "bordered" | "elevated";
  pad?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

export function Card({
  variant = "bordered",
  pad = "md",
  className,
  children,
}: CardProps) {
  return (
    <div
      data-variant={variant}
      data-pad={pad}
      className={cn(
        "border-2",

        "data-[variant=bordered]:bg-surface",
        "data-[variant=bordered]:border-border",

        "data-[variant=elevated]:bg-surface-elevated",
        "data-[variant=elevated]:border-border",

        "data-[pad=sm]:p-4",
        "data-[pad=md]:p-6",
        "data-[pad=lg]:p-8",

        className,
      )}
    >
      {children}
    </div>
  );
}
