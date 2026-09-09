import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { profile, experience, education, skills } from "../data";
import type { RichTextBlock } from "../types";

function getFirstSentence(blocks: RichTextBlock[]): string {
  const full = blocks
    .filter((b) => b._type === "block")
    .map((b) => b.children.map((c) => c.text).join(""))
    .join(" ");
  const match = full.match(/[^.!?]+[.!?]+/);
  if (match) return match[0].trim();
  return full;
}

type TimelineEntry = {
  id: string;
  title: string;
  meta: string;
  highlights: string[];
  startDate: string;
};

export function AboutPage() {
  usePageMeta("About");

  const bioFirstSentence = getFirstSentence(profile.bio);

  const softwareSkills = skills.filter((s) => s.mode === "software-dev");
  const designSkills = skills.filter((s) => s.mode === "graphic-design");
  const gameSkills = skills.filter((s) => s.mode === "game-dev");

  const processSteps = [
    { index: "01", title: "Discover", detail: "brief, constraints, references" },
    { index: "02", title: "Build", detail: "prototype, iterate, test" },
    { index: "03", title: "Ship", detail: "document, deploy, hand off" },
  ];

  const timelineEntries: TimelineEntry[] = [
    ...experience.map((exp) => ({
      id: exp._id,
      title: exp.role,
      meta: `${exp.company}${exp.location ? ` — ${exp.location}` : ""} · ${exp.startDate.slice(0, 4)}–${exp.endDate ? exp.endDate.slice(0, 4) : "Present"}`,
      highlights: exp.highlights,
      startDate: exp.startDate,
    })),
    ...education.map((edu) => ({
      id: edu._id,
      title: edu.field ? `${edu.degree}, ${edu.field}` : edu.degree,
      meta: `${edu.institution} · ${edu.startDate.slice(0, 4)}–${edu.endDate ? edu.endDate.slice(0, 4) : "Present"}`,
      highlights: edu.highlights,
      startDate: edu.startDate,
    })),
  ].sort((a, b) => (a.startDate < b.startDate ? 1 : -1));

  return (
    <PageReveal title="ABOUT">
      {/* ───────── 01 — Intro: Who I am, in one line ───────── */}
      <section>
        <p className="section-label">Who I am, in one line</p>
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
          {profile.name}
        </h1>
        <p className="font-display text-[clamp(1.1rem,2vw,1.5rem)] text-text mt-[var(--space-sm)] leading-snug">
          {profile.headline}
        </p>
        <p className="font-display text-[clamp(1rem,2vw,1.15rem)] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-md)] max-w-[65ch]">
          {bioFirstSentence}
        </p>
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] opacity-[var(--muted-opacity)] mt-[var(--space-xs)]">
          {profile.businessName} — {profile.location}
        </p>
      </section>

      {/* ───────── 02 — Skills & stack ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Skills &amp; stack</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-md)] mt-[var(--space-sm)]">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] opacity-[var(--muted-opacity)] mb-[var(--space-xs)]">
              Software Dev
            </p>
            <div className="flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
              {softwareSkills.map((s) => (
                <span key={s._id} className="tag">
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] opacity-[var(--muted-opacity)] mb-[var(--space-xs)]">
              Graphic Design
            </p>
            <div className="flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
              {designSkills.map((s) => (
                <span key={s._id} className="tag">
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] opacity-[var(--muted-opacity)] mb-[var(--space-xs)]">
              Game Dev
            </p>
            <div className="flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
              {gameSkills.map((s) => (
                <span key={s._id} className="tag">
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 03 — Process: How I approach work ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Process</p>
        <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-light tracking-[-0.01em] leading-none mb-[var(--space-sm)]">
          How I approach work
        </h2>
        <div>
          {processSteps.map((step) => (
            <article key={step.index} className="ledger-row">
              <div className="ledger-index">{step.index}</div>
              <div>
                <h3 className="ledger-title text-[clamp(1.2rem,3vw,1.8rem)]">{step.title}</h3>
                <div className="ledger-meta">{step.detail}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── 04 — Timeline Since 2014 ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Since 2014 — Timeline</p>
        <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-light tracking-[-0.01em] leading-none mb-[var(--space-sm)]">
          Timeline
        </h2>
        <div>
          {timelineEntries.map((entry, i) => (
            <article key={entry.id} className="ledger-row">
              <div className="ledger-index font-mono text-[0.75rem]">{entry.startDate.slice(0, 4)}</div>
              <div>
                <h3 className="ledger-title text-[clamp(1.1rem,2.5vw,1.6rem)]">{entry.title}</h3>
                <div className="ledger-meta">{entry.meta}</div>
                {entry.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-x-[var(--space-xs)] gap-y-[2px] mt-[var(--space-xs)]">
                    {entry.highlights.slice(0, 2).map((h) => (
                      <span key={h} className="tag">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
                {/* Hidden index for ledger pattern compliance on mobile stack */}
                <span className="sr-only">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── 05 — CTA ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Next</p>
        <div className="flex flex-col gap-[var(--space-sm)] items-start">
          <Link to="/work" className="btn-primary no-underline inline-flex min-h-[44px] items-center">
            See the work
          </Link>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] opacity-[var(--muted-opacity)]">
            Three practices — one ledger. Software, games, design.
          </p>
        </div>
      </section>
    </PageReveal>
  );
}
