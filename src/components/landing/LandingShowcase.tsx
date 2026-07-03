import { useState } from "react";
import { cn } from "../../lib/utils";
import { LandingMonolith } from "./LandingMonolith";
import { LandingColumn } from "./LandingColumn";
import { LandingGrid } from "./LandingGrid";

const variants = [
  { key: "monolith", label: "Monolith" },
  { key: "column", label: "Column" },
  { key: "grid", label: "Grid" },
] as const;

export function LandingShowcase() {
  const [active, setActive] = useState<string>("monolith");

  return (
    <div className="min-h-[calc(100dvh-5rem)] flex flex-col">
      <nav className="sticky top-0 z-50 flex gap-0 border-b-2 border-border bg-surface px-6 md:px-12 lg:px-20">
        {variants.map((v) => (
          <button
            key={v.key}
            onClick={() => setActive(v.key)}
            className={cn(
              "font-mono text-xs uppercase tracking-wider px-5 py-3 border-b-2 -mb-[2px]",
              "transition-colors duration-200",
              "cursor-pointer",
              active === v.key
                ? "border-accent text-accent"
                : "border-transparent text-text-muted hover:text-text",
            )}
          >
            {v.label}
          </button>
        ))}
      </nav>

      <div className="flex-1">
        {active === "monolith" && <LandingMonolith />}
        {active === "column" && <LandingColumn />}
        {active === "grid" && <LandingGrid />}
      </div>
    </div>
  );
}
