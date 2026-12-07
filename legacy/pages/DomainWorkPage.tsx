import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getProjects } from "../data";
import type { Mode } from "../types";

const modeMeta: Record<Mode, { title: string; intro: string; label: string }> = {
  "software-dev": {
    title: "SOFTWARE",
    intro: "Web, mobile, and tools shipped with React, Node, and Postgres.",
    label: "Software Dev",
  },
  "game-dev": {
    title: "GAME DEV",
    intro: "Godot projects: prototypes that play before they polish.",
    label: "Game Dev",
  },
  "graphic-design": {
    title: "DESIGN",
    intro: "Graphic and UI work across identities, print, and screen.",
    label: "Design",
  },
};

const order: Mode[] = ["software-dev", "game-dev", "graphic-design"];

export function DomainWorkPage({ mode }: { mode: Mode }) {
  usePageMeta(modeMeta[mode].label);
  const projects = getProjects(mode);
  return (
    <PageReveal title={modeMeta[mode].title}>
      <div data-mode={mode}>
        <section>
          <p className="section-label">{modeMeta[mode].label}</p>
          <p className="font-display text-[1rem] leading-[1.7] max-w-[65ch] opacity-[var(--muted-opacity)]">
            {modeMeta[mode].intro}
          </p>
        </section>
        <section className="mt-[var(--space-md)]">
          <div className="filter-row" role="group" aria-label="Filter works by mode">
            {order.map((m) => (
              <Link
                key={m}
                to={`/work/${m}`}
                className="filter-tag"
                aria-current={mode === m ? "page" : undefined}
              >
                {modeMeta[m].label}
              </Link>
            ))}
          </div>
        </section>
        <section className="mt-[var(--space-lg)]">
          {projects.length === 0 ? (
            <div className="empty-state-title">Nothing here yet.</div>
          ) : (
            projects.map((project, i) => (
              <Link key={project._id} to={`/work/${project.slug.current}`} className="no-underline">
                <article className="ledger-row">
                  <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h3 className="ledger-title">{project.title}</h3>
                    <div className="ledger-meta">
                      {project.role ?? modeMeta[mode].label} · {project.year}{" "}
                      {project.technologies.slice(0, 3).join(" · ")}
                    </div>
                  </div>
                </article>
              </Link>
            ))
          )}
        </section>
      </div>
    </PageReveal>
  );
}
