import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { NotFoundPage } from "./NotFoundPage";
import { getProjectBySlug } from "../data";
import type { Project } from "../types";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

function PreviewPlaceholder({ project }: { project: Project }) {
  return (
    <div className="work-preview-placeholder">
      <p className="work-preview-placeholder-title">{project.title}</p>
      <p className="work-preview-placeholder-body">No preview available.</p>
      {project.githubUrl && (
        <a
          className="btn mt-[var(--space-sm)]"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Source
        </a>
      )}
    </div>
  );
}

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [view, setView] = useState<"preview" | "images">("preview");
  const [iframeLoaded, setIframeLoaded] = useState(false);

  usePageMeta(project?.title ?? "Work");

  if (!project) {
    return <NotFoundPage />;
  }

  const label = modeLabel[project.mode] || project.mode;
  const hasLive = Boolean(project.liveUrl);
  const showIframe = hasLive && view === "preview";

  const showPreview = () => {
    setView("preview");
    setIframeLoaded(false);
  };

  const showImages = () => setView("images");

  return (
    <PageReveal title={project.title.toUpperCase()}>
      <div data-mode={project.mode}>
        <section className="pt-[var(--space-lg)]">
          <Link to="/works" className="btn">
            ← Back to works
          </Link>
        </section>

        <section className="work-preview mt-[var(--space-md)]">
          {hasLive && (
            <div className="work-preview-toggle" role="group" aria-label="Preview mode">
              <button type="button" data-active={view === "preview"} onClick={showPreview}>
                Preview
              </button>
              <span aria-hidden="true">/</span>
              <button type="button" data-active={view === "images"} onClick={showImages}>
                Images
              </button>
            </div>
          )}

          {showIframe ? (
            <div className="work-preview-frame">
              {!iframeLoaded && <p className="loading">Loading preview…</p>}
              <iframe
                className="work-preview-iframe"
                src={project.liveUrl}
                title={`${project.title} live preview`}
                loading="lazy"
                onLoad={() => setIframeLoaded(true)}
              />
            </div>
          ) : project.images.length > 0 ? (
            <div className="work-preview-gallery">
              {project.images.map((img, i) => (
                <div key={img} className="work-preview-slot">
                  <ImageWithFallback
                    images={[img]}
                    alt={project.title}
                    className="work-preview-img"
                    fallback={
                      i === 0 ? (
                        <PreviewPlaceholder project={project} />
                      ) : (
                        <span className="tag">image unavailable</span>
                      )
                    }
                  />
                </div>
              ))}
            </div>
          ) : (
            <PreviewPlaceholder project={project} />
          )}
        </section>

        <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
          <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(1.6rem,5vw,3.2rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold">
            {project.title}
          </h1>
          <p className="font-display text-[clamp(1rem,2vw,1.15rem)] leading-[1.6] text-text opacity-[var(--muted-opacity)] mt-[var(--space-md)]">
            {project.description}
          </p>
        </section>

        {project.technologies.length > 0 && (
          <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        <p className="font-mono text-[0.75rem] text-text opacity-[var(--muted-opacity)] mt-[var(--space-md)] uppercase tracking-[0.08em]">
          {[project.year, project.status, label].filter(Boolean).join(" · ")}
        </p>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-[var(--space-md)] flex flex-wrap gap-x-[var(--space-md)]">
            {project.liveUrl && (
              <a className="btn" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit live site
              </a>
            )}
            {project.githubUrl && (
              <a className="btn" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                Source
              </a>
            )}
          </div>
        )}

        <div className="mt-[var(--space-xl)] pt-[var(--space-md)] border-t-[var(--rule-width)] border-text">
          <Link to="/works" className="btn">
            ← Back to works
          </Link>
        </div>
      </div>
    </PageReveal>
  );
}
