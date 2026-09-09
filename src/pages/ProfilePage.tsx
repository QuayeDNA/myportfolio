import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { HeroSnake } from "../components/HeroGrid/HeroSnake";
import { WorkPreviewFrame } from "../components/WorkPreviewFrame";
import { profile, getFeaturedProject, getProjects } from "../data";
import type { RichTextBlock } from "../types";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

function getBioTeaser(blocks: RichTextBlock[]): string {
  if (!blocks.length) return "";
  const full = blocks
    .filter((b) => b._type === "block")
    .map((b) => b.children.map((c) => c.text).join(""))
    .join(" ");
  const sentences = full.match(/[^.!?]+[.!?]+/g);
  if (sentences) return sentences.slice(0, 2).join(" ").trim();
  return full.slice(0, 220);
}

export const ProfilePage = () => {
  usePageMeta("Home");
  const featured = getFeaturedProject();
  const bioTeaser = getBioTeaser(profile.bio);

  return (
    <PageReveal title={profile.businessName}>
      {/* 1. Hero */}
      <HeroSnake
        name={profile.name}
        headline={profile.headline}
        portraitUrl={profile.portraitUrl}
        reelUrl={profile.reelUrl}
      />

      {/* 2. Practice teasers */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="01">
        <p className="section-label">Disciplines</p>
        <div className="discipline-grid">
          {profile.modePortals.map((portal, i) => {
            const count = getProjects(portal.mode).length;
            return (
              <div key={portal.mode} data-mode={portal.mode}>
                <Link to={`/work/${portal.mode}`} className="no-underline">
                  <article className="discipline-cell">
                    <div className="discipline-index">{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="discipline-title">{portal.portalTitle}</h3>
                    <div className="discipline-tagline">{portal.portalTagline}</div>
                    <div className="mt-[var(--space-xs)]">
                      <span className="tag">{count} projects</span>
                    </div>
                  </article>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured single — Featured project flagship (MomoBridge) */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="02">
        <p className="section-label">Featured project</p>
        {featured ? (
          <div className="flex flex-col md:flex-row gap-[var(--space-lg)] items-start border-t-[var(--rule-width)] border-text pt-[var(--space-md)]">
            {/* Same WorkPreviewFrame as WorkDetailPage —live url preview, responsive, no cards */}
            <div className="w-full md:w-[55%] shrink-0">
              <WorkPreviewFrame
                title={featured.title}
                previewImage={featured.previewImage}
                liveUrl={featured.liveUrl}
              />
            </div>
            {/* title/tagline right */}
            <div className="flex-1 min-w-0">
              <div className="ledger-meta">{modeLabel[featured.mode] ?? featured.mode} — {featured.year}</div>
              <h3 className="ledger-title mt-[var(--space-xs)]">{featured.title}</h3>
              {featured.tagline && (
                <p className="font-display text-[1rem] leading-[1.6] opacity-[var(--muted-opacity)] mt-[var(--space-xs)] max-w-[60ch]">
                  {featured.tagline}
                </p>
              )}
              {featured.technologies.length > 0 && (
                <div className="mt-[var(--space-sm)] flex flex-wrap gap-x-[var(--space-xs)] gap-y-[4px]">
                  {featured.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {featured.liveUrl && (
                <div className="mt-[var(--space-sm)]">
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[0.7rem] uppercase tracking-[0.08em] underline underline-offset-4 opacity-[var(--muted-opacity)] hover:text-[var(--accent)] hover:opacity-100 transition-colors duration-[200ms] break-all"
                  >
                    {featured.liveUrl.replace(/^https?:\/\//, "")} ↗
                  </a>
                </div>
              )}
              <Link to={`/work/${featured.slug.current}`} className="btn-primary mt-[var(--space-md)] inline-flex no-underline">
                View project →
              </Link>
            </div>
          </div>
        ) : (
          <div className="empty-state-title">Nothing here yet.</div>
        )}
      </section>

      {/* 4. About teaser */}
      <section className="mt-[var(--space-xl)] section-mark" data-mark="03">
        <p className="section-label">About teaser</p>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-[var(--space-lg)] items-start border-t-[var(--rule-width)] border-text pt-[var(--space-md)]">
          <div>
            <p className="font-display text-[clamp(1rem,2vw,1.15rem)] leading-[1.6] text-text opacity-[var(--muted-opacity)]">
              {bioTeaser}
            </p>
            <Link to="/about" className="inline-flex mt-[var(--space-sm)] font-mono text-[0.8rem] underline underline-offset-4 hover:font-bold transition-[font-weight] duration-[250ms]">
              More about me →
            </Link>
          </div>
          {profile.portraitUrl ? (
            <img
              src={profile.portraitUrl}
              alt=""
              className="w-[96px] h-[96px] object-cover border border-text shrink-0"
            />
          ) : (
            <div className="w-[96px] h-[96px] border border-text flex items-center justify-center font-mono text-[0.65rem] opacity-[var(--muted-opacity)] shrink-0">
              {profile.name.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
      </section>

      {/* 5. Footer CTA */}
      <footer className="mt-[var(--space-xl)] pt-[var(--space-md)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Footer CTA</p>
        <div className="flex flex-wrap gap-x-[var(--space-md)] gap-y-[var(--space-xs)] font-mono text-[0.7rem] text-text opacity-[var(--muted-opacity)]">
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--accent)] transition-colors duration-[200ms]">
            {profile.email}
          </a>
          <span>{profile.location}</span>
        </div>
        <div className="mt-[var(--space-sm)] flex flex-wrap gap-x-[var(--space-sm)] gap-y-[var(--space-xs)]">
          {profile.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[0.7rem] underline underline-offset-4 hover:text-[var(--accent)] transition-colors duration-[200ms]"
            >
              {link.platform}
            </a>
          ))}
        </div>
        <Link to="/contact" className="btn mt-[var(--space-md)] inline-flex no-underline">
          Let&apos;s talk →
        </Link>
      </footer>
    </PageReveal>
  );
};
