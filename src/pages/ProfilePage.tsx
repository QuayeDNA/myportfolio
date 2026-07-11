import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { profile, getFeaturedProjects } from "../data/content";

export const ProfilePage = () => {
  usePageMeta("Home");
  const featured = getFeaturedProjects();

  const modeLabel: Record<string, string> = {
    "game-dev": "Game Dev",
    "graphic-design": "Graphic Design",
    "software-dev": "Software Dev",
  };

  return (
    <PageReveal title="DNA-STUDIOS">
      {/* Hero */}
      <section style={{ minHeight: "min(60vh, 32rem)" }} className="flex flex-col justify-end">
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,8vw,5.5rem)] text-text transition-[font-weight] duration-[250ms] ease-[ease] hover:font-extrabold uppercase">
          {profile.name}
        </h1>
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.15em] mt-2 text-text opacity-[var(--muted-opacity)] transition-colors duration-200 ease-[ease] hover:text-accent">
          {profile.headline}
        </p>
      </section>

      {/* Featured work */}
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">Featured work</p>
        {featured.length === 0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : (
          featured.map((project, i) => {
            const label = modeLabel[project.mode] || project.mode;
            return (
              <Link key={project._id} to="#" className="no-underline">
                <article className="ledger-row">
                  <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 className="ledger-title">{project.title}</h3>
                    <div className="ledger-meta">
                      {label}
                      {project.technologies.length > 0 && (
                        <> — {project.technologies.slice(0, 3).join(" — ")}</>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            );
          })
        )}
      </section>
    </PageReveal>
  );
};
