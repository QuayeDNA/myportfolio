interface ComingSoonProps {
  mode: string;
  label: string;
}

export function ComingSoon({ mode, label }: ComingSoonProps) {
  return (
    <section className="min-h-[clamp(16rem,50vh,24rem)] flex flex-col justify-center" data-mode={mode}>
      <p className="section-label">{label}</p>
      <p className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text mt-4">
        Coming soon
      </p>
      <p className="font-mono text-[0.85rem] text-text opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[480px] leading-relaxed">
        I&rsquo;m currently curating the work for this discipline. Check back
        soon to see the full collection.
      </p>
    </section>
  );
}
