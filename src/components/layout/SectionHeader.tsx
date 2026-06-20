interface SectionHeaderProps {
  number: string;
  title: string;
  right?: string;
}

export function SectionHeader({ number, title, right }: SectionHeaderProps) {
  return (
    <header className="border-y-2 border-ink bg-paper-mid px-8 py-3.5 md:px-10 shadow-edge">
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {number}
        </span>
        <h2 className="font-display text-lg font-bold leading-tight text-ink md:text-xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-ink/30" aria-hidden="true" />
        {right ? (
          <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            {right}
          </span>
        ) : null}
      </div>
    </header>
  );
}
