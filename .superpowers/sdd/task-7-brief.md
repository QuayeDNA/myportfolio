# Task 7: Create AboutPage

**Files:**
- Create: `src/pages/AboutPage.tsx`

## Requirements

Create file with:

```tsx
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { profile } from "../data/content";

export function AboutPage() {
  usePageMeta("About");

  return (
    <PageReveal title="ABOUT">
      <section className="mt-[var(--space-xl)]">
        <p className="section-label">About</p>
        <h1 className="font-display font-light leading-[0.9] tracking-[-0.02em] text-[clamp(2rem,6vw,4rem)] text-text mt-4 mb-6">
          {profile.name}
        </h1>
        <p className="font-display text-base text-text opacity-[var(--muted-opacity)] leading-relaxed max-w-[600px]">
          {profile.bio?.[0]?.children?.[0]?.text || "Full-stack developer and UI/UX designer."}
        </p>
      </section>

      <section className="mt-[var(--space-xl)] pt-[var(--space-lg)] border-t-[var(--rule-width)] border-text">
        <p className="section-label">Contact</p>
        <div className="font-mono text-sm text-text mt-4 space-y-2">
          {profile.email && <p>{profile.email}</p>}
          {profile.location && <p className="opacity-[var(--muted-opacity)]">{profile.location}</p>}
        </div>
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
git add src/pages/AboutPage.tsx
git commit -m "feat(about): add AboutPage"
```
