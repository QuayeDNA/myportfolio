import { cn } from "../../lib/utils";

interface StackProps {
  gap?: "xs" | "sm" | "md" | "lg" | "xl";
  direction?: "row" | "col";
  children: React.ReactNode;
  className?: string;
}

export function Stack({
  gap = "md",
  direction = "col",
  className,
  children,
}: StackProps) {
  return (
    <div
      data-gap={gap}
      data-direction={direction}
      className={cn(
        "flex",

        "data-[direction=col]:flex-col",
        "data-[direction=row]:flex-row data-[direction=row]:flex-wrap",

        "data-[gap=xs]:gap-2",
        "data-[gap=sm]:gap-4",
        "data-[gap=md]:gap-6",
        "data-[gap=lg]:gap-8",
        "data-[gap=xl]:gap-12",

        className,
      )}
    >
      {children}
    </div>
  );
}
