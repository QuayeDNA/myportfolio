import { cn } from "../../lib/utils";

interface DividerProps {
  weight?: "sm" | "md" | "lg";
  className?: string;
}

export function Divider({ weight = "md", className }: DividerProps) {
  return (
    <hr
      data-weight={weight}
      className={cn(
        "w-full",

        "data-[weight=sm]:border-b data-[weight=sm]:border-border",
        "data-[weight=md]:border-b-2 data-[weight=md]:border-border-strong",
        "data-[weight=lg]:border-b-[3px] data-[weight=lg]:border-border-strong",

        className,
      )}
    />
  );
}
