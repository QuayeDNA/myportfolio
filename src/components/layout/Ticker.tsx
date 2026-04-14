interface TickerProps {
  items?: string[];
  label?: string;
}

const defaultItems = [
  "Available for freelance and full-time roles",
  "React . Next.js . Node.js . TypeScript",
  "UI and UX Design with Full-Stack delivery",
  "Based in Accra, collaborating globally",
  "Open to product, platform, and design systems work",
];

export function Ticker({ items = defaultItems, label = "Latest" }: TickerProps) {
  const loopItems = [...items, ...items];

  return (
    <div className="flex items-center overflow-hidden border-y-2 border-ink bg-ink text-paper">
      <span className="shrink-0 border-r-2 border-accent bg-accent px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-paper z-10">
        {label}
      </span>
      <div className="animate-ticker flex min-w-max items-center gap-12 whitespace-nowrap px-6 py-2 md:gap-16 md:px-8">
        {loopItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-mono text-xs uppercase tracking-widest text-paper/85"
          >
            <span className="text-accent">◆ </span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
