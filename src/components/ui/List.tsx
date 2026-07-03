import { cn } from "../../lib/utils";

interface ListProps {
  variant?: "bullet" | "number" | "divider";
  items: string[];
  className?: string;
}

const variants: Record<string, string> = {
  bullet: "list-disc list-inside marker:text-accent",
  number: "list-decimal list-inside marker:text-accent",
  divider: "",
};

export function List({ variant = "bullet", items, className }: ListProps) {
  const Tag = variant === "number" ? "ol" : "ul";

  return (
    <Tag className={cn("font-sans text-text space-y-2", variants[variant], className)}>
      {items.map((item, i) => (
        <li key={i} className={variant === "divider" ? "border-b-2 border-border pb-2 last:border-b-0 last:pb-0" : ""}>
          {item}
        </li>
      ))}
    </Tag>
  );
}
