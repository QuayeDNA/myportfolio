import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { HeroSnake } from "../components/HeroGrid/HeroSnake";
import { profile, getFeaturedProjects } from "../data";
import type { RichTextBlock } from "../types";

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

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

export const ProfilePage = () => {
  usePageMeta("Home");
  const featured = getFeaturedProjects();

  return (
    <PageReveal title={profile.businessName}>
      {/* Hero — full page height, full-bleed grid with the name/
          headline's real footprint carved out as an L-shaped wall.
          Note: this needs to render outside whatever gives the rest
          of the page its 900px content column — check PageReveal /
          the layout wrapper if this ends up constrained to that
          width instead of the full viewport. */}
      <HeroSnake name={profile.name} headline={profile.headline} portraitUrl={profile.portraitUrl} />

      {/* Bio */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="01">
        <p className="section-label">About</p>
        {renderRichText(profile.bio)}
        <p className="font-mono text-[0.75rem] mt-[var(--space-sm)] text-text opacity-[var(--muted-opacity)]">
          {profile.location}
        </p>
      </section>

      {/* Disciplines — a real grid, one column per mode, each pulling
          its own accent from the existing data-mode cascade rather
          than the page's ambient one. This is the one place all
          three mode colors can appear on the same screen. */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="02">
        <p className="section-label">Disciplines</p>
        <div className="discipline-grid">
          {profile.modePortals.map((portal, i) => (
            <div key={portal.mode} data-mode={portal.mode}>
              <Link to={`/${portal.mode}`} className="no-underline">
                <article className="discipline-cell">
                  <div className="discipline-index">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="discipline-title">{portal.portalTitle}</h3>
                  <div className="discipline-tagline">{portal.portalTagline}</div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="03">
        <p className="section-label">Featured work</p>
        {featured.length === 0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : (
          featured.map((project, i) => {
            const label = modeLabel[project.mode] || project.mode;
            return (
              <Link key={project._id} to={`/works/${project.slug.current}`} className="no-underline">
                <article className="ledger-row">
                  <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 className="ledger-title">{project.title}</h3>
                    <div className="ledger-meta">{label}</div>
                    {project.technologies.length > 0 && (
                      <div className="mt-[var(--space-xs)]">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </Link>
            );
          })
        )}
      </section>

      {/* Footer */}
      <footer className="mt-[var(--space-xl)] pt-[var(--space-md)] border-t-[var(--rule-width)] border-text font-mono text-[0.7rem] text-text opacity-[var(--muted-opacity)] flex flex-wrap gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
        <span>{profile.email}</span>
        <span>{profile.location}</span>
      </footer>
    </PageReveal>
  );
};