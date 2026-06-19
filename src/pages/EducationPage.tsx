import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { SectionHeader } from "../components/layout/SectionHeader";
import { education, certifications } from "../data/portfolioData";

function EducationEntry({
  entry,
}: {
  entry: (typeof education)[number];
}) {
  const { degree, institution, location, duration, status, grade } = entry;
  const isInProgress = status.toLowerCase().includes("in progress");

  return (
    <div className="grid border-b-2 border-ink lg:grid-cols-[1fr_2fr]">
      <div className="border-b-2 border-ink bg-paper-mid p-6 lg:border-b-0 lg:border-r-2 lg:p-8">
        <span className="font-mono text-xs tabular-nums tracking-wider text-ink-faint">
          {duration}
        </span>
      </div>
      <div className="p-6 lg:p-8">
        <div className="flex items-start gap-3">
          <h3 className="font-display text-xl font-black leading-tight text-ink">
            {degree}
          </h3>
          {isInProgress && (
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-available flex items-center gap-1 mt-1.5">
              <span className="inline-block h-1.5 w-1.5 bg-available rounded-none" />
              In Progress
            </span>
          )}
        </div>
        <p className="mt-1 font-body text-base text-ink-muted">
          {institution}
          <span className="mx-2 text-ink-faint">·</span>
          <span className="text-ink-faint">{location}</span>
        </p>
        <p className="mt-2 label-mono">{status}</p>
        {grade && (
          <p className="mt-1 font-mono text-xs text-ink-muted">{grade}</p>
        )}
      </div>
    </div>
  );
}

function CertificationCard({
  cert,
}: {
  cert: (typeof certifications)[number];
}) {
  return (
    <div className="border-2 border-ink p-6 transition-colors duration-150 hover:bg-paper-mid">
      <div className="flex items-start justify-between mb-3">
        <span className="font-mono text-xs tabular-nums tracking-wider text-ink-faint">
          {cert.year}
        </span>
      </div>
      <h3 className="font-display text-lg font-black leading-tight text-ink mb-1">
        {cert.name}
      </h3>
      <p className="font-body text-sm text-ink-muted mb-2">{cert.issuer}</p>
      {cert.credentialNote && (
        <p className="label-mono">{cert.credentialNote}</p>
      )}
    </div>
  );
}

export function EducationPage() {
  usePageMeta({ title: "Education & Certifications" });
  const reveal = useReveal<HTMLElement>();

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 04" title="Education" right="ACADEMICS" />

      <section
        ref={reveal.ref}
        className={`reveal ${reveal.isVisible ? "visible" : ""}`}
      >
        <div>
          {education.map((entry, _index) => (
            <EducationEntry key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      <SectionHeader number="§ 04.1" title="Certifications" right="CREDENTIALS" />

      <section className="border-b-2 border-ink">
        <div className="grid grid-cols-1 border-b-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <CertificationCard key={cert.id} cert={cert} />
          ))}
        </div>
      </section>
    </div>
  );
}
