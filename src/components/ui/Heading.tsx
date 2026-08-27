import { cn } from "../../lib/utils";

interface HeadingProps {
  level?: 1 | 2 | 3 | 4;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

const sizeMap: Record<number, string> = {
  1: "text-[clamp(2.5rem,8vw,5.5rem)] font-light",
  2: "text-[clamp(1.6rem,5vw,3.2rem)]",
  3: "text-[clamp(1.1rem,2vw,1.5rem)]",
  4: "text-xl",
};

export function Heading({
  level = 1,
  as,
  className,
  children,
}: HeadingProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = (as || `h${level}`) as any;

  return (
    <Tag
      className={cn(
        "font-display text-text leading-tight",
        sizeMap[level],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
