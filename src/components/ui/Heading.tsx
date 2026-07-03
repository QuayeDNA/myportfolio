import { cn } from "../../lib/utils";

interface HeadingProps {
  level?: 1 | 2 | 3 | 4;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

export function Heading({
  level = 1,
  as,
  className,
  children,
}: HeadingProps) {
  const Tag: React.ElementType = as || (`h${level}` as React.ElementType);

  return (
    <Tag
      data-level={level}
      className={cn(
        "font-display text-text uppercase tracking-tight",

        "data-[level=1]:text-4xl data-[level=1]:font-bold data-[level=1]:leading-tight",
        "md:data-[level=1]:text-5xl",

        "data-[level=2]:text-3xl data-[level=2]:font-bold data-[level=2]:leading-snug",
        "md:data-[level=2]:text-4xl",

        "data-[level=3]:text-2xl data-[level=3]:font-semibold data-[level=3]:leading-snug",
        "md:data-[level=3]:text-3xl",

        "data-[level=4]:text-xl data-[level=4]:font-semibold data-[level=4]:leading-normal",
        "md:data-[level=4]:text-2xl",

        className,
      )}
    >
      {children}
    </Tag>
  );
}
