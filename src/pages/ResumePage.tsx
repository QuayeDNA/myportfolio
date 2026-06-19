import { useCallback, useState } from "react";
import { SectionHeader } from "../components/layout/SectionHeader";
import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { contact, experience, education, skills, certifications, resumeMeta } from "../data/portfolioData";
import { generateResumeDocx } from "../utils/resumeExport";

function SkillCategory({
  category,
}: {
  category: (typeof skills.categories)[number];
}) {
  return (
    <div className="border-b border-ink/20 py-4 last:border-b-0">
      <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mb-2">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {category.items.map((item) => (
          <span key={item} className="tag-outline">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ResumePage() {
  usePageMeta({ title: "Résumé", description: `Resume and CV of ${contact.name} — ${contact.title}.` });
  const reveal = useReveal<HTMLElement>();
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(async () => {
    setExporting(true);
    try {
      await generateResumeDocx();
    } catch (err) {
      console.error("Failed to generate DOCX:", err);
    } finally {
      setExporting(false);
    }
  }, []);

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 06" title="Résumé" right="CV" />

      <section
        ref={reveal.ref}
        className={`reveal ${reveal.isVisible ? "visible" : ""} border-b-2 border-ink`}
      >
        <div className="grid border-b-2 border-ink lg:grid-cols-[1fr_2fr]">
          {/* LEFT — Contact + Skills */}
          <div className="border-b-2 border-ink bg-paper-mid p-6 lg:border-b-0 lg:border-r-2 lg:p-8">
            <div className="mb-8">
              <h2 className="font-display text-2xl font-black leading-tight text-ink">
                {contact.name}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                {contact.shortTitle}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="label-mono-wide mb-2">Location</h3>
                <p className="font-body text-sm text-ink">{contact.location}</p>
              </div>
              <div>
                <h3 className="label-mono-wide mb-2">Contact</h3>
                <p className="font-body text-sm text-ink">{contact.email}</p>
                <p className="font-body text-sm text-ink-muted">{contact.phone}</p>
              </div>
              <div>
                <h3 className="label-mono-wide mb-2">Online</h3>
                <p className="font-body text-sm text-ink">{contact.github}</p>
                <p className="font-body text-sm text-ink-muted">{contact.linkedin}</p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="label-mono-wide mb-3">Skills</h3>
              {skills.categories.map((cat) => (
                <SkillCategory key={cat.id} category={cat} />
              ))}
            </div>
          </div>

          {/* RIGHT — Experience + Education */}
          <div className="p-6 lg:p-8">
            {/* Experience */}
            <h3 className="label-mono-wide mb-4">Experience</h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-accent pl-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] tabular-nums text-ink-faint">
                      {exp.duration}
                    </span>
                    {exp.current && (
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-available">
                        Current
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-base font-black leading-tight text-ink">
                    {exp.title}
                  </h4>
                  <p className="font-body text-sm text-ink-muted">
                    {exp.company}
                    <span className="mx-1.5 text-ink-faint">·</span>
                    {exp.location}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {exp.achievements.slice(0, 3).map((a, i) => (
                      <li key={i} className="flex items-start gap-2 font-body text-sm leading-relaxed text-ink-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-ink-faint" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education */}
            <h3 className="label-mono-wide mb-4 mt-8">Education</h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="border-l-2 border-accent/60 pl-4">
                  <span className="font-mono text-[10px] tabular-nums text-ink-faint">
                    {edu.duration}
                  </span>
                  <h4 className="font-display text-base font-black leading-tight text-ink">
                    {edu.degree}
                  </h4>
                  <p className="font-body text-sm text-ink-muted">
                    {edu.institution}
                    {edu.grade && (
                      <>
                        <span className="mx-1.5 text-ink-faint">·</span>
                        {edu.grade}
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="label-mono-wide mb-4 mt-8">Certifications</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="border border-ink/30 p-3">
                  <p className="font-mono text-[9px] tabular-nums text-ink-faint">{cert.year}</p>
                  <p className="font-body text-sm font-medium text-ink mt-0.5">{cert.name}</p>
                  <p className="font-mono text-[9px] text-ink-muted">{cert.issuer}</p>
                </div>
              ))}
            </div>

            {/* Download actions */}
            <div className="mt-8 flex flex-wrap gap-3 border-t-2 border-ink pt-6">
              <a
                href={resumeMeta.pdfPath}
                download
                className="btn-secondary px-6 py-3 text-xs"
              >
                {resumeMeta.downloadLabel}
              </a>
              <button
                onClick={handleExport}
                disabled={exporting}
                className="btn-primary px-6 py-3 text-xs"
              >
                {exporting ? "Generating…" : "Download DOCX →"}
              </button>
            </div>
            <p className="mt-3 label-mono-wide">
              Last updated {resumeMeta.lastUpdated}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
