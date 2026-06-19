import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { SectionHeader } from "../components/layout/SectionHeader";
import { experience } from "../data/portfolioData";

function ExperienceEntry({
  entry,
}: {
  entry: (typeof experience)[number];
}) {
  const { title, company, location, duration, current, type, achievements } = entry;

  return (
    <div className="grid border-b-2 border-ink last:border-b-0 lg:grid-cols-[1fr_2fr]">
      <div className="border-b-2 border-ink bg-paper-mid p-6 lg:border-b-0 lg:border-r-2 lg:p-8">
        <div className="flex items-center justify-between lg:flex-col lg:items-start lg:gap-3">
          <span className="font-mono text-xs tabular-nums tracking-wider text-ink-faint">
            {duration}
          </span>
          <div className="flex items-center gap-2">
            <span className="tag-pill">{type}</span>
            {current && (
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-available flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 bg-available rounded-none" />
                Current
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="p-6 lg:p-8">
        <h3 className="font-display text-xl font-black leading-tight text-ink">
          {title}
        </h3>
        <p className="mt-1 font-body text-base text-ink-muted">
          {company}
          <span className="mx-2 text-ink-faint">·</span>
          <span className="text-ink-faint">{location}</span>
        </p>
        <ul className="mt-4 space-y-2">
          {achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-3 font-body text-sm leading-relaxed text-ink-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" />
              {achievement}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ExperiencePage() {
  usePageMeta({ title: "Experience", description: "Work experience and professional journey of David Quaye — full-stack developer, game developer, and designer." });
  const reveal = useReveal<HTMLElement>();

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 03" title="Experience" right="TIMELINE" />
      <section
        ref={reveal.ref}
        className={`reveal ${reveal.isVisible ? "visible" : ""} border-b-2 border-ink`}
      >
        <div>
          {experience.map((entry, _index) => (
            <ExperienceEntry key={entry.id} entry={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}
