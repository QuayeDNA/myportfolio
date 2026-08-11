# Client Websites Collection Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a single "Client Websites" collection project whose details page renders each client site (Shebre, OsuEle Ventures, GG-Prosperity) as its own preview frame with its own live link, navigable as a carousel.

**Architecture:** Add an optional `clientSites?: ClientSite[]` field to the `Project` type (no breaking change — existing projects omit it). When present, `WorkDetailPage` renders a carousel branch instead of the single preview frame, and synthesizes one action button per site. `WorkPreviewFrame` props narrow to `{ title, previewImage, liveUrl }` so a `ClientSite` can feed it directly.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, CSS custom tokens (`src/tokens/`). No test framework — verification is `npm run build` (runs `tsc && vite build`) and `npm run lint`.

## Global Constraints

- Design follows `DESIGN.md`: no cards, no icons, no gradients; structure only via `--rule-width` rules and spacing tokens; exactly two interactions (color shift, font-weight shift).
- Do NOT delete `styled-components` from `package.json`.
- Follow existing patterns in `src/pages/WorkDetailPage.tsx`, `src/components/WorkPreviewFrame.tsx`, and `src/tokens/works.css`.
- Live URLs are real and confirmed: Shebre `https://shebre.com`, OsuEle `https://osuele.com`, GG-Prosperity `https://www.gg-prosperity.com`.

---

### Task 1: Add `ClientSite` type and `clientSites` field to `Project`

**Files:**
- Modify: `src/types/index.ts`

**Interfaces:**
- Consumes: existing `ProjectLink`, `ProjectStatus`, `Project` types.
- Produces: `ClientSite` interface; `Project.clientSites?: ClientSite[]`. Task 3 uses `ClientSite` to type the data; Task 4 and 5 read `project.clientSites`.

- [ ] **Step 1: Add the `ClientSite` interface**

Insert directly above the `Project` interface (after the `ProjectStatus` type, around line 111):

```ts
export interface ClientSite {
  title: string;
  tagline?: string;
  description?: string;
  role?: string;
  client?: string;
  year: string;
  status?: ProjectStatus;
  technologies: string[];
  liveUrl?: string;
  previewImage?: string;
  links?: ProjectLink[];
  orientation?: "landscape" | "portrait" | "square";
}
```

- [ ] **Step 2: Add the field to `Project`**

In the `Project` interface, in the `// ── Links ──` block (after `links?: ProjectLink[];`), add:

```ts
  /**
   * A client-website collection. When present, the detail page renders each
   * site as its own preview frame (carousel) instead of a single preview.
   */
  clientSites?: ClientSite[];
```

- [ ] **Step 3: Verify types**

Run: `npm run build`
Expected: `tsc` passes, then `vite build` completes.

- [ ] **Step 4: Commit**

```bash
git add src/types/index.ts
git commit -m "feat: add ClientSite type and clientSites field to Project"
```

---

### Task 2: Narrow `WorkPreviewFrame` props

**Files:**
- Modify: `src/components/WorkPreviewFrame.tsx`
- Modify: `src/pages/WorkDetailPage.tsx:156`

**Interfaces:**
- Consumes: no external dependencies beyond hooks already imported.
- Produces: `WorkPreviewFrameProps { title: string; previewImage?: string; liveUrl?: string; className?: string }`. Task 4 renders `<WorkPreviewFrame title site previewImage liveUrl>`.

- [ ] **Step 1: Change the props interface**

In `src/components/WorkPreviewFrame.tsx`, replace the interface and remove the `Project` import:

```tsx
import { useElementWidth } from "../hooks/useElementWidth";
import { useIsMobileViewport } from "../hooks/useIsMobileViewport";

interface WorkPreviewFrameProps {
  title: string;
  previewImage?: string;
  liveUrl?: string;
  /** Applied to the outer frame — pass "playable" for game-dev sections per the mode rider. */
  className?: string;
}
```

Remove the line `import type { Project } from "../types";` and delete the now-empty line above it.

- [ ] **Step 2: Update the component body**

Change the function signature:

```tsx
export function WorkPreviewFrame({ title, previewImage, liveUrl, className }: WorkPreviewFrameProps) {
```

Then replace every remaining `project.` reference in the body with the destructured prop:
- `project.liveUrl` → `liveUrl`
- `project.previewImage` → `previewImage`
- `project.title` → `title`

(Occurrences: `const hasLive = Boolean(project.liveUrl);`, `const hasImage = Boolean(project.previewImage) && !imageFailed;`, the `barLabel` and `barStatus` ternaries, `mode === "image" && project.previewImage &&`, `src={project.previewImage}`, `mode === "live" && width > 0`, `src={project.liveUrl}`, `project.title` in the empty state, and both `project.liveUrl` uses in the overlay.)

- [ ] **Step 3: Update the call site**

In `src/pages/WorkDetailPage.tsx` line 156, change:

```tsx
<WorkPreviewFrame project={project} className={isGameDev ? "playable" : undefined} />
```

to:

```tsx
<WorkPreviewFrame
  title={project.title}
  previewImage={project.previewImage}
  liveUrl={project.liveUrl}
  className={isGameDev ? "playable" : undefined}
/>
```

- [ ] **Step 4: Verify**

Run: `npm run build` and `npm run lint`
Expected: both pass clean (no unused-import errors — `Project` import removed; no TS errors).

- [ ] **Step 5: Commit**

```bash
git add src/components/WorkPreviewFrame.tsx src/pages/WorkDetailPage.tsx
git commit -m "refactor: narrow WorkPreviewFrame props to title, previewImage, liveUrl"
```

---

### Task 3: Add the client-websites collection entry; remove standalone OsuEle

**Files:**
- Modify: `src/data/projects/software-dev.ts`

**Interfaces:**
- Consumes: `Project`, `ClientSite` types from `src/types/index.ts`.
- Produces: `proj-client-websites` entry at `order: 12` with `clientSites` — the data Task 5 renders.

- [ ] **Step 1: Remove the standalone OsuEle entry**

Delete the entire `proj-osuele-ventures` object (currently lines 377–399, the last entry in the array). Remove the trailing comma of the entry before it (`proj-markdown-editor`, ends at line 375).

- [ ] **Step 2: Add the collection entry**

Append to the array:

```ts
  {
    _id: "proj-client-websites",
    title: "Client Websites",
    slug: { current: "client-websites" },
    tagline: "Three brands, three stacks, one practice",
    description:
      "A collection of client websites built end to end — Shebre (music & dance ensemble), Osuele Ventures (telecom, construction, sports), and GG-Prosperity Ventures (sustainable energy & agriculture). Each is a live product with its own content model, design system, and stack, rendered here as a single body of client work.",
    shortDescription: "Three live client sites, one practice",
    mode: "software-dev",
    category: "client-websites",
    role: "Frontend developer",
    client: "Shebre, Osuele Ventures, GG-Prosperity Ventures",
    year: "2025–2026",
    duration: "2025–2026",
    status: "completed",
    order: 12,

    images: [],
    orientation: "landscape",

    technologies: ["Next.js", "React", "TypeScript", "Vite", "Tailwind CSS", "Sanity"],
    platform: ["Web"],

    clientSites: [
      {
        title: "Shebre",
        tagline: "Music & Dance Ensemble, Accra",
        description:
          "Live drum & dance ensemble carrying rhythm, voice, and movement from Ghana's coastlines and market squares to any stage, hall, or courtyard. Design language drawn from Ghanaian print ephemera — concert flyers, kente cloth, rubber stamps — not template defaults.",
        role: "Frontend developer",
        client: "Shebre",
        year: "2026",
        status: "completed",
        technologies: ["Next.js 16", "Sanity", "Tailwind CSS v4", "React Hook Form", "Resend", "Zod"],
        liveUrl: "https://shebre.com",
        orientation: "landscape",
      },
      {
        title: "Osuele Ventures",
        tagline: "Telecom, construction, and a sports club in one site",
        description:
          "Official website for Osuele Ventures, a multidisciplinary business providing telecommunications, construction, civil engineering, and sports club services in Ghana. Six pages, responsive, with SEO metadata and structured data throughout.",
        role: "Frontend developer",
        client: "Osuele Ventures",
        year: "2025",
        status: "completed",
        technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "React Router"],
        liveUrl: "https://osuele.com",
        orientation: "landscape",
      },
      {
        title: "GG-Prosperity Ventures",
        tagline: "Sustainable energy and agriculture, made presentable",
        description:
          "Production website for GG-Prosperity Ventures Limited, a Ghanaian sustainable energy and agricultural company based in Accra. Next.js App Router with Sanity schemas, Formspree contact handling, and analytics wiring.",
        role: "Frontend developer",
        client: "GG-Prosperity Ventures Limited",
        year: "2026",
        status: "completed",
        technologies: ["Next.js", "Sanity", "Tailwind CSS", "React Hook Form", "Zod", "Formspree"],
        liveUrl: "https://www.gg-prosperity.com",
        orientation: "landscape",
      },
    ],

    problem:
      "Client sites are one-off engagements — each a full brand, content model, and deployment. Listed as separate projects they read as disconnected one-offs, and a detail page built around a single preview can't represent a body of client work.",
    solution:
      "One collection entry where every site keeps its own live link, preview frame, and stack, navigable as a carousel. The practice reads as a collection — three brands, three stacks, one way of working — without flattening each site into a thumbnail.",
    highlights: [
      "Shebre — a print-ephemera design language (kente, stamps, torn paper) over Next.js and Sanity",
      "Osuele Ventures — a six-page corporate site spanning telecom, construction, and a sports club",
      "GG-Prosperity — sustainable energy & agriculture site with a full Sanity content model and analytics",
    ],
  },
```

- [ ] **Step 3: Verify**

Run: `npm run build` and `npm run lint`
Expected: both pass. Confirm `clientSites` typechecks (each entry satisfies `ClientSite`).

- [ ] **Step 4: Commit**

```bash
git add src/data/projects/software-dev.ts
git commit -m "feat: add client websites collection entry, remove standalone OsuEle"
```

---

### Task 4: Create `ClientSitesCarousel` component and styles

**Files:**
- Create: `src/components/ClientSitesCarousel.tsx`
- Modify: `src/tokens/works.css`

**Interfaces:**
- Consumes: `ClientSite` type; `WorkPreviewFrame` with the narrowed props from Task 2.
- Produces: `ClientSitesCarousel({ sites }: { sites: ClientSite[] })`. Task 5 imports and renders it.

- [ ] **Step 1: Create the component**

```tsx
import { useState } from "react";
import { WorkPreviewFrame } from "./WorkPreviewFrame";
import type { ClientSite } from "../types";

interface ClientSitesCarouselProps {
  sites: ClientSite[];
}

export function ClientSitesCarousel({ sites }: ClientSitesCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = sites.length;
  const site = sites[Math.min(index, count - 1)];

  const goTo = (next: number) => setIndex(((next % count) + count) % count);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    }
  };

  return (
    <div className="client-carousel" onKeyDown={handleKeyDown}>
      <div className="client-carousel-nav" role="group" aria-label="Client websites">
        <button type="button" onClick={() => goTo(index - 1)} disabled={count <= 1} aria-label="Previous site">
          ←
        </button>
        <span className="client-carousel-index">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => goTo(index + 1)} disabled={count <= 1} aria-label="Next site">
          →
        </button>
      </div>

      <WorkPreviewFrame title={site.title} previewImage={site.previewImage} liveUrl={site.liveUrl} />

      <div className="client-carousel-meta">
        {site.tagline && <p className="client-carousel-caption">{site.tagline}</p>}
        {site.links && site.links.length > 0 && (
          <div className="client-carousel-links">
            {site.links.map((link) => (
              <a key={link.url} className="btn" href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Add styles to `src/tokens/works.css`**

Append at the end of the file:

```css
/* Client-websites collection carousel — the same mono nav language as
   the Preview/Images toggle, no new interactions beyond color shift. */
.client-carousel-nav {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-sm);
}

.client-carousel-nav button {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  letter-spacing: inherit;
  color: var(--text);
  opacity: var(--muted-opacity);
  cursor: pointer;
  transition: color 200ms ease, font-weight 250ms ease;
}

.client-carousel-nav button:hover:not(:disabled) {
  color: var(--accent);
}

.client-carousel-nav button:disabled {
  opacity: calc(var(--muted-opacity) * 0.4);
  cursor: default;
}

.client-carousel-index {
  opacity: var(--muted-opacity);
}

.client-carousel-meta {
  margin-top: var(--space-sm);
}

.client-carousel-caption {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  opacity: var(--muted-opacity);
}

.client-carousel-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-xs);
}
```

- [ ] **Step 3: Verify**

Run: `npm run build` and `npm run lint`
Expected: both pass. (The component is not yet rendered anywhere — TS still typechecks the file.)

- [ ] **Step 4: Commit**

```bash
git add src/components/ClientSitesCarousel.tsx src/tokens/works.css
git commit -m "feat: add ClientSitesCarousel component and styles"
```

---

### Task 5: Wire the collection branch into `WorkDetailPage`

**Files:**
- Modify: `src/pages/WorkDetailPage.tsx`

**Interfaces:**
- Consumes: `ClientSitesCarousel` from Task 4; `project.clientSites` from Task 3.
- Produces: collection rendering — nothing new exported.

- [ ] **Step 1: Add the import**

At the top of `src/pages/WorkDetailPage.tsx`, after the `WorkPreviewFrame` import:

```tsx
import { ClientSitesCarousel } from "../components/ClientSitesCarousel";
```

- [ ] **Step 2: Derive collection flags**

After the `const isGraphicDesign = project.mode === "graphic-design";` line, add:

```tsx
  const clientSites = project.clientSites ?? [];
  const isCollection = clientSites.length > 0;
  const hasImages = isCollection
    ? clientSites.some((site) => Boolean(site.previewImage))
    : project.images.length > 0;
```

- [ ] **Step 3: Fix the view default**

Replace the `useState` initializer so a collection starts in Preview:

```tsx
  const [view, setView] = useState<"preview" | "images">(() => {
    if (!project) return "preview";
    if (project.clientSites?.length) return "preview";
    return !project.liveUrl && !project.previewImage && project.images.length > 0 ? "images" : "preview";
  });
```

- [ ] **Step 4: Synthesize action links for collections**

Replace the `links` computation with a collection branch:

```tsx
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
```

- [ ] **Step 5: Render the carousel in the preview section**

Replace the preview section body (currently `{view === "preview" || !hasImages ? ( <WorkPreviewFrame ... /> ) : ( gallery )}`) with:

```tsx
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
```

- [ ] **Step 6: Remove the now-unused `hasImages` declaration**

If a duplicate `const hasImages = project.images.length > 0;` still exists further down the file (from the original code), delete it — Step 2 already declares `hasImages`. Confirm only one declaration remains.

- [ ] **Step 7: Verify**

Run: `npm run build` and `npm run lint`
Expected: both pass.

Manual check (optional, dev server): visit `/works/client-websites` — three "Visit …" buttons in the actions row; a carousel frame with `01 / 03` and ← / →; arrow keys navigate; images toggle (if a site gains a `previewImage`) shows the grid. Non-collection projects (e.g. `/works/elms-exams-logistic-management-system`) render exactly as before.

- [ ] **Step 8: Commit**

```bash
git add src/pages/WorkDetailPage.tsx
git commit -m "feat: render clientSites collections as a carousel on the work detail page"
```
