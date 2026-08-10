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

  const story = (
    [
      project.problem ? { title: "The problem", body: project.problem } : null,
      project.solution ? { title: "The approach", body: project.solution } : null,
    ].filter((s): s is { title: string; body: string } => s !== null)
  ).map((s, i) => ({ ...s, index: String(i + 1).padStart(2, "0") }));

  const related = (
    project.relatedSlugs
      ? (project.relatedSlugs.map((s) => getProjectBySlug(s)).filter(Boolean) as Project[])
      : getProjects(project.mode).filter((p) => p._id !== project._id)
  ).slice(0, 3);

  return (
    <PageReveal title={project.title.toUpperCase()}>
      <div data-mode={project.mode}>
        {/* ── Back — one link, at the top; the nav covers the rest ── */}
        <section className="pt-[var(--space-lg)]">
          <Link to="/works" className="btn">
            ← Works
          </Link>
        </section>

        {/* ── Hero — the masthead: index, title, lede ── */}
        <section className="mt-[var(--space-lg)]">
          {project.tagline && <p className="section-index">{project.tagline}</p>}
          <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2rem,6vw,4rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
            {project.title}
          </h1>
          {project.description && (
            <p className="font-display text-[clamp(1.1rem,2vw,1.4rem)] leading-[1.4] text-text mt-[var(--space-md)] max-w-[65ch]">
              {project.description}
            </p>
          )}
        </section>

        {/* ── Facts — the compact spec strip framing the title ── */}
        {specRows.length > 0 && (
          <section className="mt-[var(--space-md)]">
            <dl className="work-spec">
              {specRows.map((row) => (
                <div key={row.label}>
                  <dt className="work-spec-label">{row.label}</dt>
                  <dd className="work-spec-value">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* ── Tags ── */}
        {project.technologies.length > 0 && (
          <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* ── Actions — visit / source, where the preview they point at follows ── */}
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

        {/* ── Preview ── a static fold snapshot, not an embedded website */}
        <section className="work-preview mt-[var(--space-xl)]">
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
        </section>

        {/* ── The story — a numbered editorial sequence ── */}
        {story.length > 0 && (
          <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text space-y-[var(--space-lg)]">
            {story.map((s) => (
              <div key={s.title}>
                <div className="flex items-baseline gap-[var(--space-sm)]">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] opacity-[var(--muted-opacity)]">
                    {s.index}
                  </span>
                  <h2 className="font-display font-normal text-[clamp(1.3rem,3vw,1.8rem)] text-text">
                    {s.title}
                  </h2>
                </div>
                <p className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] mt-[var(--space-sm)] max-w-[70ch]">
                  {s.body}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* ── Results — the number is the title, the label is the index ── */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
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
          </section>
        )}

        {/* ── Case study ── longer-form write-up, reserved for flagship projects */}
        {project.caseStudy && project.caseStudy.length > 0 && (
          <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
            <p className="section-index">Case study</p>
            <div className="space-y-[var(--space-lg)]">
              {project.caseStudy.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display font-normal text-[clamp(1.3rem,3vw,1.8rem)] text-text mb-[var(--space-sm)]">
                    {section.heading}
                  </h2>
                  <div className="font-display text-[1rem] leading-[1.7] text-text opacity-[var(--muted-opacity)] space-y-[var(--space-sm)] max-w-[70ch]">
                    {renderBlocks(section.body)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Highlights ── a close-out ledger of key moments */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
            <p className="section-index">Key moments</p>
            {project.highlights.map((h, i) => (
              <div className="ledger-row" key={h}>
                <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="ledger-title text-[clamp(1rem,2.5vw,1.4rem)]">{h}</h3>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ── Related ── */}
        {related.length > 0 && (
          <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
            <p className="section-index">More in {label}</p>
            {related.map((p) => (
              <Link to={`/works/${p.slug.current}`} key={p._id} className="ledger-row block">
                <div className="ledger-index">{p.year}</div>
                <div>
                  <h3 className="ledger-title">{p.title}</h3>
                  {p.shortDescription && <div className="ledger-meta">{p.shortDescription}</div>}
                </div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </PageReveal>
  );
}
