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
      data-size={size}
      data-muted={muted || undefined}
      data-mono={mono || undefined}
      className={cn(
        "font-sans leading-relaxed",
        "text-text",

        "data-[muted]:text-text-muted",

        "data-[mono]:font-mono",

        "data-[size=sm]:text-sm",
        "data-[size=md]:text-base",
        "data-[size=lg]:text-lg",

        className,
      )}
    >
      {children}
    </Tag>
  );
}
