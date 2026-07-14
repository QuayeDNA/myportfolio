import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import {
  profile,
  experience,
  education,
  skills,
  type RichTextBlock,
} from "../data/content";
import { resumeData } from "../data/resume-data";
import {
  IdentityMark,
  WaveArt,
  CodeMark,
  DesignMark,
  GameMark,
  TimelineLine,
  FoundationArt,
  ToolkitArt,
  ConnectArt,
} from "../components/svgs";

function renderRichText(blocks: RichTextBlock[]) {
  return blocks.map((block, i) => {
    if (block._type !== "block") return null;
    return (
      <p
        key={i}
        className="font-display text-[clamp(1rem,2vw,1.15rem)] leading-[1.6] text-text opacity-[var(--muted-opacity)]"
      >
        {block.children.map((child, j) => (
          <span key={j}>{child.text}</span>
        ))}
      </p>
    );
  });
}

export function AboutPage() {
  usePageMeta("About");

  const sortedExperience = [...experience].sort((a, b) => a.order - b.order);
  const sortedEducation = [...education].sort((a, b) => a.order - b.order);

  const softwareSkills = skills.filter((s) => s.mode === "software-dev");
  const designSkills = skills.filter((s) => s.mode === "graphic-design");
  const gameSkills = skills.filter((s) => s.mode === "game-dev");

  return (
    <PageReveal title="ABOUT">
      {/* ───────── 01 — Identity ───────── */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="01">
        <div className="absolute -top-10 right-0 w-[200px] h-[200px] opacity-[0.06] pointer-events-none select-none">
          <IdentityMark className="w-full h-full" />
        </div>
        <p className="section-label">Identity</p>
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
          {profile.name}
        </h1>
        <p className="font-display text-[clamp(1.1rem,2vw,1.5rem)] text-text mt-[var(--space-sm)] leading-snug">
          {profile.headline}
        </p>
        <p className="font-mono text-[0.85rem] text-text opacity-[var(--muted-opacity)] mt-[var(--space-xs)]">
          {profile.businessName} — {profile.location}
        </p>
      </section>

      {/* ───────── 02 — Story ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text section-mark relative" data-mark="02">
        <div className="absolute -top-6 left-0 w-full h-[120px] opacity-[0.05] pointer-events-none select-none overflow-hidden">
          <WaveArt className="w-full h-full" />
        </div>
        <p className="section-label">Story</p>
        <p className="font-display text-[clamp(1rem,2vw,1.15rem)] leading-[1.7] text-text">
          {resumeData.summary}
        </p>
        <div className="mt-[var(--space-md)]">
          {renderRichText(profile.bio)}
        </div>
      </section>

      {/* ───────── 03 — Disciplines ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text section-mark" data-mark="03">
        <p className="section-label">Disciplines</p>
        <div className="discipline-grid">
          {profile.modePortals.map((portal, i) => {
            const Symbol =
              portal.mode === "software-dev"
                ? CodeMark
                : portal.mode === "graphic-design"
                  ? DesignMark
                  : GameMark;
            return (
              <div key={portal.mode} data-mode={portal.mode}>
                <article className="discipline-cell">
                  <div className="discipline-index">
                    <span className="inline-block w-[60px] h-[60px] opacity-[0.2] align-middle mr-[var(--space-sm)]">
                      <Symbol className="w-full h-full" />
                    </span>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="discipline-title">{portal.portalTitle}</h3>
                  <div className="discipline-tagline">{portal.portalTagline}</div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* ───────── 04 — Journey ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text section-mark relative" data-mark="04">
        <div className="absolute left-0 top-0 bottom-0 w-[40px] opacity-[0.05] pointer-events-none select-none hidden md:block">
          <TimelineLine className="w-full h-full" />
        </div>
        <p className="section-label">Journey</p>
        <div>
          {sortedExperience.map((exp, i) => (
            <article key={exp._id} className="ledger-row">
              <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3 className="ledger-title">{exp.role}</h3>
                <div className="ledger-meta">
                  {exp.company}
                  {exp.location ? ` — ${exp.location}` : ""} ·{" "}
                  {exp.startDate.slice(0, 4)}–
                  {exp.endDate ? exp.endDate.slice(0, 4) : "Present"}
                </div>
                {exp.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-x-[var(--space-xs)] gap-y-[2px] mt-[var(--space-xs)]">
                    {exp.highlights.slice(0, 2).map((h) => (
                      <span key={h} className="tag">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── 05 — Foundation ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text section-mark relative" data-mark="05">
        <div className="absolute -top-6 left-0 w-full h-[100px] opacity-[0.04] pointer-events-none select-none overflow-hidden">
          <FoundationArt className="w-full h-full" />
        </div>
        <p className="section-label">Foundation</p>
        <div>
          {sortedEducation.map((edu, i) => (
            <article key={edu._id} className="ledger-row">
              <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
              <div>
                <h3 className="ledger-title">
                  {edu.degree}
                  {edu.field ? `, ${edu.field}` : ""}
                </h3>
                <div className="ledger-meta">
                  {edu.institution} · {edu.startDate.slice(0, 4)}–
                  {edu.endDate ? edu.endDate.slice(0, 4) : "Present"}
                </div>
                {edu.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-x-[var(--space-xs)] gap-y-[2px] mt-[var(--space-xs)]">
                    {edu.highlights.map((h) => (
                      <span key={h} className="tag">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── 06 — Toolkit ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text section-mark relative" data-mark="06">
        <div className="absolute -bottom-6 left-0 w-full h-[120px] opacity-[0.04] pointer-events-none select-none overflow-hidden">
          <ToolkitArt className="w-full h-full" />
        </div>
        <p className="section-label">Toolkit</p>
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

      {/* ───────── 07 — Connect ───────── */}
      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text section-mark" data-mark="07">
        <div className="absolute -top-10 right-0 w-[120px] h-[120px] opacity-[0.05] pointer-events-none select-none">
          <ConnectArt className="w-full h-full" />
        </div>
        <p className="section-label">Connect</p>
        <div className="font-mono text-[0.85rem] text-text space-y-[var(--space-xs)] mt-[var(--space-sm)]">
          <p>
            <span className="opacity-[var(--muted-opacity)]">Email: </span>
            <a
              href={`mailto:${profile.email}`}
              className="text-text no-underline transition-colors duration-200 ease-in-out hover:text-[var(--accent)]"
            >
              {profile.email}
            </a>
          </p>
          <p>
            <span className="opacity-[var(--muted-opacity)]">Location: </span>
            {profile.location}
          </p>
          <div className="flex flex-wrap gap-x-[var(--space-md)] gap-y-[var(--space-xs)] mt-[var(--space-sm)] pt-[var(--space-sm)] border-t-[var(--rule-width-hairline)] border-text">
            {profile.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.75rem] text-text no-underline transition-colors duration-200 ease-in-out hover:text-[var(--accent)] uppercase tracking-[0.08em]"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageReveal>
  );
}
