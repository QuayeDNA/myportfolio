import { tickerItems } from "../../data/portfolioData";

interface TickerProps {
  items?: string[];
  label?: string;
}

export function Ticker({ items, label = "Latest" }: TickerProps) {
  const sourceItems = items ?? tickerItems;
  const loopItems = [...sourceItems, ...sourceItems];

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
