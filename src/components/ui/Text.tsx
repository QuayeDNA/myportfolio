import { cn } from "../../lib/utils";

interface TextProps {
  size?: "sm" | "md" | "lg";
  muted?: boolean;
  mono?: boolean;
  as?: "p" | "span" | "div";
  children: React.ReactNode;
  className?: string;
}

export function Text({
  size = "md",
  muted = false,
  mono = false,
  as: Tag = "p",
  className,
  children,
}: TextProps) {
  return (
    <Tag
      className={cn(
        "text-text",
        mono && "font-mono",
        muted && "opacity-60",
        size === "sm" && "text-sm",
        size === "md" && "text-base",
        size === "lg" && "text-lg",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
