import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getProjects } from "../data";
import type { Mode } from "../types";

const domains: { mode: Mode; title: string; tagline: string; path: string }[] = [
  { mode: "software-dev", title: "Software dev", tagline: "Web, mobile, tools", path: "/work/software-dev" },
  { mode: "game-dev", title: "Game dev", tagline: "Godot projects", path: "/work/game-dev" },
  { mode: "graphic-design", title: "Design", tagline: "Graphic + UI work", path: "/work/graphic-design" },
];

export function WorkHubPage() {
  usePageMeta("Work");
  return (
    <PageReveal title="WORK">
      <section>
        <p className="section-label">Three practices, one ledger</p>
        <p className="font-display text-[1rem] leading-[1.7] max-w-[65ch] opacity-[var(--muted-opacity)]">
          Software that ships, games that play, and design that holds, each with its own brief, tools, and case studies.
        </p>
      </section>
      <section className="mt-[var(--space-xl)]">
        {domains.map((d, i) => {
          const count = getProjects(d.mode).length;
          return (
            <Link key={d.mode} to={d.path} className="no-underline" data-mode={d.mode}>
              <article className="ledger-row">
                <div className="ledger-index">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="ledger-title">{d.title}</h3>
                  <div className="ledger-meta">
                    {d.tagline} · {count} projects
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </section>
    </PageReveal>
  );
}
