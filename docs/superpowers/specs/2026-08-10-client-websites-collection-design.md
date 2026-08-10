# Client Websites Collection — Design

Date: 2026-08-10
Status: Approved

## Problem

Client website work (Shebre, OsuEle Ventures, GG-Prosperity) is currently
scattered — OsuEle exists as a standalone project entry, and the others don't
appear at all. Each site is a thin, comparable deliverable: a content-driven
corporate or portfolio site. Listing them as three separate case studies
dilutes the "client work as a practice" story, and forces the detail page's
single-preview model to stretch over multiple unrelated links.

## Goal

One "Client Websites" entry in the software-dev ledger whose details page
renders each site as its own preview frame with its own live link, navigable
as a carousel. Multiple live links per site (and per collection) must be
supported without breaking the current structure.

## Approach

Add an optional `clientSites` field to the `Project` type. Existing projects
have no `clientSites`, so current rendering is untouched. When present, the
detail page renders a carousel branch.

### Data model

New type in `src/types/index.ts`:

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

`Project` gains one optional field: `clientSites?: ClientSite[]`.

No change to `ProjectLink` or the `links` array — multiple links already work.

### Collection entry

One new project in `src/data/projects/software-dev.ts`:

- `_id: "proj-client-websites"`
- mode `software-dev`, category `client-websites`
- description / problem / solution frame client work as a practice
- `clientSites` holds three sites:
  - **Shebre** — photography site; Next.js + Sanity; portfolio / showcase /
    journey / credentials pages
  - **OsuEle Ventures** — Vite + Tailwind; six-page corporate site (telecom,
    construction, civil engineering, sports club)
  - **GG-Prosperity** — Next.js + Sanity; sustainable energy & agriculture

The standalone `proj-osuele-ventures` entry is removed — it moves into the
collection.

### Details page branch (`src/pages/WorkDetailPage.tsx`)

When `project.clientSites?.length`:

- **Actions row**: synthesized links = one button per site (`Visit Shebre`,
  `Visit OsuEle Ventures`, …) built from each site's `liveUrl`, plus any
  collection-level `links`. Uses the existing links render path.
- **Preview**: carousel — one `WorkPreviewFrame` at a time, prev/next arrows,
  mono index (`01 / 03`), keyboard arrow support.
- **Images toggle**: falls back to the existing gallery grid, rendering every
  site's `previewImage`.

### Preview frame contract (`src/components/WorkPreviewFrame.tsx`)

Narrow `WorkPreviewFrameProps` to `{ title, previewImage, liveUrl }` — the
component already only reads those three fields from `Project`. No logic
change; a `ClientSite` can then feed the frame directly.

## Verification

- `npm run build` passes
- `npm run lint` passes
- Non-collection detail pages render identically to before
