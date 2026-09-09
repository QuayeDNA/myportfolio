import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { WorkPreviewFrame } from "../components/WorkPreviewFrame";
import { ClientSitesCarousel } from "../components/ClientSitesCarousel";
import { NotFoundPage } from "./NotFoundPage";
import { getProjectBySlug, getProjects } from "../data";
import type { Project, RichTextBlock } from "../types";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

function renderBlocks(blocks?: RichTextBlock[]) {
  if (!blocks || blocks.length === 0) return null;
  return blocks.map((block, i) => <p key={i}>{block.children.map((c) => c.text).join("")}</p>);
}

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  // Default to the gallery only when there's genuinely nothing to preview
  // (no live site, no dedicated screenshot) but images exist.
  const [view, setView] = useState<"preview" | "images">(() => {
    if (!project) return "preview";
    if (project.clientSites?.length) return "preview";
    return !project.liveUrl && !project.previewImage && project.images.length > 0 ? "images" : "preview";
  });

  usePageMeta(project?.title ?? "Work");

  if (!project) {
    return <NotFoundPage />;
  }

  const label = modeLabel[project.mode] || project.mode;
  const isGameDev = project.mode === "game-dev";
  const isGraphicDesign = project.mode === "graphic-design";

  const clientSites = project.clientSites ?? [];
  const isCollection = clientSites.length > 0;
  const hasImages = isCollection
    ? clientSites.some((site) => Boolean(site.previewImage))
    : project.images.length > 0;

  const specRows: { label: string; value: string }[] = [
    { label: "Year", value: project.year },
    project.role ? { label: "Role", value: project.role } : null,
    label ? { label: "Discipline", value: label } : null,
    project.client ? { label: "Client", value: project.client } : null,
    project.duration ? { label: "Duration", value: project.duration } : null,
    project.status ? { label: "Status", value: project.status } : null,
    project.platform?.length ? { label: "Platform", value: project.platform.join(", ") } : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  const links =
    isCollection
      ? [
          ...clientSites
            .filter((site) => site.liveUrl)
            .map((site) => ({ label: `Visit ${site.title}`, url: site.liveUrl as string, kind: "live" as const })),
          ...(project.links ?? []),
        ]
      : project.links?.length
        ? project.links
        : ([
            project.liveUrl ? { label: "Visit live site", url: project.liveUrl, kind: "live" } : null,
            project.githubUrl ? { label: "Source", url: project.githubUrl, kind: "source" } : null,
          ].filter((l): l is { label: string; url: string; kind: string } => l !== null));

  // Next project: circular next in same mode
  const modeProjects = getProjects(project.mode);
  const currentIdx = modeProjects.findIndex((p) => p._id === project._id);
  const nextProject: Project | undefined =
    modeProjects.length > 1 ? modeProjects[(currentIdx + 1) % modeProjects.length] : undefined;
  // Fallback when only one in mode: still offer next across all? Keep undefined then no next row.
  const hasNext = Boolean(nextProject && nextProject._id !== project._id);

  const hasContext = Boolean(project.problem || project.description);
  const hasProcess = Boolean(project.solution || (project.highlights && project.highlights.length > 0) || (project.caseStudy && project.caseStudy.length > 0) || hasImages);
  const hasOutcome = Boolean((project.metrics && project.metrics.length > 0) || project.images.length > 0 || project.shortDescription);

  return (
    <PageReveal title={project.title.toUpperCase()}>
      <div data-mode={project.mode}>
        {/* ── Back — primary anchor to hub ── */}
        <section className="pt-[var(--space-lg)]">
          <Link to="/work" className="btn">
            ← Work
          </Link>
        </section>

        {/* ── Sticky ToC — anchors to the 5 sections ── */}
        <nav
          aria-label="Case study sections"
          className="sticky top-0 z-10 mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-sm)] gap-y-[4px] border-b-[var(--rule-width)] border-text bg-[var(--ground)] py-[var(--space-xs)] font-mono text-[0.7rem] uppercase tracking-[0.08em]"
        >
          <a href="#header" className="opacity-[var(--muted-opacity)] hover:text-[var(--accent)] hover:opacity-100 transition-colors duration-[200ms]">
            Header
          </a>
          <span aria-hidden="true" className="opacity-[var(--muted-opacity)]">
            /
          </span>
          <a href="#context" className="opacity-[var(--muted-opacity)] hover:text-[var(--accent)] hover:opacity-100 transition-colors duration-[200ms]">
            Context
          </a>
          <span aria-hidden="true" className="opacity-[var(--muted-opacity)]">
            /
          </span>
          <a href="#process" className="opacity-[var(--muted-opacity)] hover:text-[var(--accent)] hover:opacity-100 transition-colors duration-[200ms]">
            Process
          </a>
          <span aria-hidden="true" className="opacity-[var(--muted-opacity)]">
            /
          </span>
          <a href="#outcome" className="opacity-[var(--muted-opacity)] hover:text-[var(--accent)] hover:opacity-100 transition-colors duration-[200ms]">
            Outcome
          </a>
          <span aria-hidden="true" className="opacity-[var(--muted-opacity)]">
            /
          </span>
          <a href="#next" className="opacity-[var(--muted-opacity)] hover:text-[var(--accent)] hover:opacity-100 transition-colors duration-[200ms]">
            Next project
          </a>
        </nav>

        {/* ═══ 1. Header ═══ */}
        <section id="header" className="mt-[var(--space-lg)]">
          <p className="section-index">Header — {label} · {project.year}</p>
          {project.tagline && <p className="section-index">{project.tagline}</p>}
          <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2rem,6vw,4rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
            {project.title}
          </h1>
          {project.description && (
            <p className="font-display text-[clamp(1.1rem,2vw,1.4rem)] leading-[1.4] text-text mt-[var(--space-md)] max-w-[65ch]">
              {project.description}
            </p>
          )}
          {project.shortDescription && project.shortDescription !== project.description && (
            <p className="font-mono text-[0.85rem] leading-[1.6] opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[65ch]">
              {project.shortDescription}
            </p>
          )}

          {/* Spec strip */}
          {specRows.length > 0 && (
            <div className="mt-[var(--space-md)]">
              <dl className="work-spec">
                {specRows.map((row) => (
                  <div key={row.label}>
                    <dt className="work-spec-label">{row.label}</dt>
                    <dd className="work-spec-value">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Tags */}
          {project.technologies.length > 0 && (
            <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          {links.length > 0 && (
            <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
              {links.map((link) => (
                <a
                  key={link.url}
                  className={isGameDev ? "btn playable" : "btn"}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ═══ 2. Context ═══ */}
        {hasContext ? (
          <section id="context" className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
            <p className="section-index">02 — Context</p>
            <h2 id="context-heading" className="font-display font-normal text-[clamp(1.3rem,3vw,1.8rem)] text-text">
              Context
            </h2>
            {project.problem ? (
              <p className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[70ch]">
                {project.problem}
              </p>
            ) : null}
            {/* description as supporting context when problem exists; hidden duplication handled by check above */}
            {project.description && project.problem ? (
              <p className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[70ch]">
                {project.description}
              </p>
            ) : null}
            {/* when no problem, show description as context fallback */}
            {!project.problem && project.description ? (
              <p className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[70ch]">
                {project.description}
              </p>
            ) : null}
          </section>
        ) : null}

        {/* ═══ 3. Process ═══ */}
        {hasProcess ? (
          <section id="process" className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
            <p className="section-index">03 — Process</p>
            <h2 id="process-heading" className="font-display font-normal text-[clamp(1.3rem,3vw,1.8rem)] text-text">
              Process
            </h2>
            {project.solution ? (
              <p className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[70ch]">
                {project.solution}
              </p>
            ) : null}

            {/* Highlights as ordered ledger inside Process */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="mt-[var(--space-lg)]">
                <p className="section-index">Key moments</p>
                {project.highlights.map((h, i) => (
                  <div className="ledger-row" key={h}>
                    <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                    <div>
                      <h3 className="ledger-title text-[clamp(1rem,2.5vw,1.4rem)]">{h}</h3>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Case study sections — process-like content */}
            {project.caseStudy && project.caseStudy.length > 0 && (
              <div className="mt-[var(--space-lg)] space-y-[var(--space-lg)]">
                {project.caseStudy.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-display font-normal text-[clamp(1.1rem,2.5vw,1.4rem)] text-text mb-[var(--space-sm)]">
                      {section.heading}
                    </h3>
                    <div className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] space-y-[var(--space-sm)] max-w-[70ch]">
                      {renderBlocks(section.body)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Preview — kept within Process so the fold is process-adjacent */}
            <div className="work-preview mt-[var(--space-lg)]">
              {hasImages && (
                <div className="work-preview-toggle" role="group" aria-label="Preview mode">
                  <button type="button" data-active={view === "preview"} onClick={() => setView("preview")}>
                    Preview
                  </button>
                  <span aria-hidden="true">/</span>
                  <button type="button" data-active={view === "images"} onClick={() => setView("images")}>
                    Images
                  </button>
                </div>
              )}

              {view === "preview" || !hasImages ? (
                isCollection ? (
                  <ClientSitesCarousel sites={clientSites} />
                ) : (
                  <WorkPreviewFrame
                    title={project.title}
                    previewImage={project.previewImage}
                    liveUrl={project.liveUrl}
                    className={isGameDev ? "playable" : undefined}
                  />
                )
              ) : (
                <div className="work-preview-gallery">
                  {isCollection
                    ? clientSites.map((site) => (
                        <div key={site.title} className="work-preview-slot">
                          {site.previewImage ? (
                            <ImageWithFallback
                              images={[site.previewImage]}
                              alt={site.title}
                              className="work-preview-img"
                              fallback={<span className="tag">image unavailable</span>}
                            />
                          ) : (
                            <span className="tag">{site.title}</span>
                          )}
                        </div>
                      ))
                    : project.images.map((img, i) => (
                        <div key={img} className={isGraphicDesign ? "plate" : "work-preview-slot"}>
                          <ImageWithFallback
                            images={[img]}
                            alt={`${project.title} — image ${i + 1}`}
                            className="work-preview-img"
                            fallback={<span className="tag">image unavailable</span>}
                          />
                        </div>
                      ))}
                </div>
              )}
            </div>
          </section>
        ) : null}

        {/* ═══ 4. Outcome ═══ */}
        {hasOutcome ? (
          <section id="outcome" className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
            <p className="section-index">04 — Outcome</p>
            <h2 id="outcome-heading" className="font-display font-normal text-[clamp(1.3rem,3vw,1.8rem)] text-text">
              Outcome
            </h2>

            {/* Metrics — By the numbers */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-[var(--space-md)]">
                <p className="section-index">By the numbers</p>
                <div className="flex flex-col sm:flex-row divide-y-[var(--rule-width)] divide-text sm:divide-y-0 sm:divide-x-[var(--rule-width)]">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="py-[var(--space-md)] sm:flex-1 sm:py-[var(--space-sm)] sm:px-[var(--space-md)] sm:first:pl-0">
                      <div className="font-mono text-[0.7rem] uppercase tracking-[0.08em] opacity-[var(--muted-opacity)]">
                        {m.label}
                      </div>
                      <div className="font-display font-normal text-[clamp(1.6rem,5vw,3.2rem)] leading-none tracking-[-0.02em] mt-[var(--space-xs)]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery — remaining images (when view is preview, show gallery here as Outcome evidence) */}
            {project.images.length > 0 && !isCollection && (
              <div className="mt-[var(--space-lg)]">
                <p className="section-index">Gallery</p>
                <div className="work-preview-gallery">
                  {project.images.map((img, i) => (
                    <div key={img} className={isGraphicDesign ? "plate" : "work-preview-slot"}>
                      <ImageWithFallback
                        images={[img]}
                        alt={`${project.title} — outcome image ${i + 1}`}
                        className="work-preview-img"
                        fallback={<span className="tag">image unavailable</span>}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            {isCollection && clientSites.some((s) => Boolean(s.previewImage)) && (
              <div className="mt-[var(--space-lg)]">
                <p className="section-index">Gallery</p>
                <div className="work-preview-gallery">
                  {clientSites
                    .filter((s) => Boolean(s.previewImage))
                    .map((site) => (
                      <div key={site.title} className="work-preview-slot">
                        <ImageWithFallback
                          images={[site.previewImage as string]}
                          alt={site.title}
                          className="work-preview-img"
                          fallback={<span className="tag">image unavailable</span>}
                        />
                      </div>
                    ))}
                </div>
              </div>
            )}

            {project.shortDescription && (
              <p className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-lg)] max-w-[70ch]">
                {project.shortDescription}
              </p>
            )}
          </section>
        ) : null}

        {/* ═══ 5. Next project ═══ */}
        <section id="next" className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
          <p className="section-index">05 — Next project</p>
          <h2 className="font-display font-normal text-[clamp(1.3rem,3vw,1.8rem)] text-text">Next project</h2>
          {hasNext && nextProject ? (
            <Link to={`/work/${nextProject.slug.current}`} className="ledger-row block no-underline">
              <div className="ledger-index">{nextProject.year}</div>
              <div>
                <h3 className="ledger-title">{nextProject.title}</h3>
                {nextProject.shortDescription && <div className="ledger-meta">{nextProject.shortDescription}</div>}
                <div className="font-mono text-[0.75rem] uppercase tracking-[0.08em] mt-[var(--space-xs)] opacity-[var(--muted-opacity)]">
                  Next project →
                </div>
              </div>
            </Link>
          ) : (
            <p className="font-mono text-[0.85rem] opacity-[var(--muted-opacity)] mt-[var(--space-sm)]">
              No further projects in {label} — explore the full ledger.
            </p>
          )}
          <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
            <Link to={`/work/${project.mode}`} className="btn">
              Back to {label}
            </Link>
            <Link to="/work" className="btn">
              All work →
            </Link>
          </div>
        </section>
      </div>
    </PageReveal>
  );
}
