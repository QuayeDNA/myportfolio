# Task 6: Create WorksPage — all projects

**Files:**
- Create: `src/pages/WorksPage.tsx`

## Requirements

Create file with:

```tsx
import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getAllProjects } from "../data/content";

const modeLabel: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

export function WorksPage() {
  usePageMeta("Works");
  const all = getAllProjects();

  return (
    <PageReveal title="WORKS">
      <section>
        <p className="section-label">All work</p>
        {all.length === 0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : (
          all.map((project, i) => {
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
}
```

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add src/pages/WorksPage.tsx
git commit -m "feat(works): add WorksPage with all-project ledger"
```
