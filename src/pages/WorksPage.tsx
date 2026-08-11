import { useState } from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getAllProjects } from "../data";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

const modeOrder = ["software-dev", "game-dev", "graphic-design"] as const;

export function WorksPage() {
  usePageMeta("Works");
  const all = getAllProjects();
  const [mode, setMode] = useState<string | null>(null);

  const counts = new Map<string, number>();
  for (const project of all) {
    counts.set(project.mode, (counts.get(project.mode) ?? 0) + 1);
  }

  const visible = mode ? all.filter((p) => p.mode === mode) : all;

  return (
    <PageReveal title="WORKS">
      <section>
        <p className="section-label">
          {mode ? `Filtered by [ ${modeLabel[mode] ?? mode} ]` : "All work"}
          {` — ${visible.length}`}
        </p>
        <div className="filter-row" role="group" aria-label="Filter works by mode">
          {modeOrder
            .filter((m) => counts.has(m))
            .map((m) => (
              <button
                key={m}
                type="button"
                className="filter-tag"
                aria-pressed={mode === m}
                onClick={() => setMode(mode === m ? null : m)}
              >
                {modeLabel[m]}
              </button>
            ))}
        </div>
        {visible.length === 0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : (
          visible.map((project, i) => {
            const label = modeLabel[project.mode] || project.mode;
            return (
              <Link key={project._id} to={`/works/${project.slug.current}`} className="no-underline">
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
}
