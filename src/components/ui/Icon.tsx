import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

interface IconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

export function Icon({ icon: LucideIcon, size = 18, className }: IconProps) {
  return (
    <span className={cn("inline-flex items-center justify-center text-current", className)}>
      <LucideIcon size={size} strokeWidth={2} />
    </span>
  );
}
