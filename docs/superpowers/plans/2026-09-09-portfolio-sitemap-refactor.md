# Portfolio Sitemap & Section Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor portfolio IA from fragmented `/works`+3 root mode routes to hub `/work` with 3 child domain routes under `/work/*` and restructure each page section-by-section per the 6 flow images, using local `src/data` and existing `src/tokens`.

**Architecture:** Single `DomainWorkPage` parameterized by `Mode` handles all 3 domain listings (keeps 3 separate routes per sitemap). `WorkHubPage` is new parent. `App.tsx` routes migrated with 301 `Navigate` redirects. Pages reuse `ledger.css`, `filter.css`, `forms.css`, `buttons.css`, `states.css`, and `data-mode` riders — no new palettes.

**Tech Stack:** React 19 + React Router 7 + Vite 7 + Tailwind v4 + `src/tokens` ledger system + Vercel Serverless + Resend

## Global Constraints

- Colors: only `--ground` #0b0b0a/#f0efe9, `--text`, `--accent` per `src/tokens/modes.css:16-18` (#4f9c66 game-dev, #cf8a44 graphic-design, #5a8dbc software-dev) — no color-mix, no image pastels.
- Typography: `--font-display` Archivo variable 100-900 + `--font-mono` IBM Plex Mono only.
- Spacing: `--space-xs` 0.5rem, `--space-sm` 1rem, `--space-md` 1.5rem, `--space-lg` clamp(1.5rem,4vw,3rem), `--space-xl` clamp(3rem,8vw,6rem).
- Rule: `--rule-width` 1px (as implemented in `base.css:12`), no third weight.
- Motion: `color 200ms ease` + `font-weight 250ms ease` only; `game-dev` `.playable` rider gated by `data-mode`.
- Data: local `src/data` only — `types/index.ts:132` Project fields already contain role/year/client/problem/solution/metrics/caseStudy etc. — no Sanity.
- No cards, shadows, gradients, icons, border-radius>0, synthesized shades.
- Each page sits in `max-width:1440px` centered column; nav is full-width with thick bottom rule.

---

### Task 1: Routing & Navigation Migration

**Files:**
- Modify: `src/App.tsx:18-44`
- Modify: `src/data/navigation.ts:1-11`
- Create: `src/pages/WorkHubPage.tsx`
- Modify: `vercel.json` (if exists) or create redirects

**Interfaces:**
- Consumes: `Mode` from `src/types/index.ts:1`, `projects` from `src/data/projects`
- Produces: New routes `/work`, `/work/software-dev`, `/work/game-dev`, `/work/graphic-design`, `/work/:slug` + redirects from legacy paths. `navigationItems` shape stays `NavItem {id,label,icon,path,tooltip}` but values change.

- [ ] **Step 1: Write failing verification script**

Create `scripts/verify-routes.mjs` (or inline bash check):

```js
import fs from 'fs';
const app = fs.readFileSync('src/App.tsx','utf8');
const mustHave = ['/work"', '/work/software-dev', '/work/game-dev', '/work/graphic-design', '/work/:slug', 'Navigate', '/works'];
const missing = mustHave.filter(s => !app.includes(s));
if (missing.length) { console.error('FAIL missing:', missing); process.exit(1); }
console.log('PASS routes present');
```

Run: `node scripts/verify-routes.mjs`
Expected: FAIL with missing routes before implementation.

- [ ] **Step 2: Run verification to confirm failure**

Run: `node scripts/verify-routes.mjs`
Expected: FAIL — lists missing new routes.

- [ ] **Step 3: Create WorkHubPage**

Create `src/pages/WorkHubPage.tsx`:

```tsx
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
          Software that ships, games that play, design that holds — each with its own brief, tools, and case studies.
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
                  <div className="ledger-meta">{d.tagline} — {count} projects</div>
                </div>
              </article>
            </Link>
          );
        })}
      </section>
    </PageReveal>
  );
}
```

- [ ] **Step 4: Update App.tsx routes**

Modify `src/App.tsx:18-44` to:

```tsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { ProfilePage } from "@/pages/ProfilePage";
import { AboutPage } from "@/pages/AboutPage";
import { WorkHubPage } from "@/pages/WorkHubPage";
import { DomainWorkPage } from "@/pages/DomainWorkPage";
import { WorkDetailPage } from "@/pages/WorkDetailPage";
import { ContactPage } from "@/pages/ContactPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { DesignSystemPage } from "@/pages/DesignSystemPage";
// ... providers unchanged
<Routes>
  <Route path="/" element={<ProfilePage />} />
  <Route path="/work" element={<WorkHubPage />} />
  <Route path="/work/software-dev" element={<DomainWorkPage mode="software-dev" />} />
  <Route path="/work/game-dev" element={<DomainWorkPage mode="game-dev" />} />
  <Route path="/work/graphic-design" element={<DomainWorkPage mode="graphic-design" />} />
  <Route path="/work/:slug" element={<WorkDetailPage />} />
  <Route path="/about" element={<AboutPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/design-system" element={<DesignSystemPage />} />
  {/* Legacy redirects */}
  <Route path="/works" element={<Navigate to="/work" replace />} />
  <Route path="/works/:slug" element={<WorkDetailPageRedirect />} />
  <Route path="/software-dev" element={<Navigate to="/work/software-dev" replace />} />
  <Route path="/game-dev" element={<Navigate to="/work/game-dev" replace />} />
  <Route path="/graphic-design" element={<Navigate to="/work/graphic-design" replace />} />
  <Route path="/projects" element={<Navigate to="/work" replace />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

Add helper `WorkDetailPageRedirect` that reads `useParams` slug and `Navigate to={`/work/${slug}`}`.

Delete imports for old `WorksPage`, `SoftwareDevPage`, `GameDevPage`, `GraphicDesignPage`.

- [ ] **Step 5: Update navigation.ts**

Modify `src/data/navigation.ts`:

```ts
export const navigationItems: NavItem[] = [
  { id: "home", label: "Home", icon: "User", path: "/", tooltip: "Home" },
  { id: "work", label: "Work", icon: "Code", path: "/work", tooltip: "Work — 3 practice areas" },
  { id: "about", label: "About", icon: "GraduationCap", path: "/about", tooltip: "About" },
  { id: "contact", label: "Contact", icon: "Mail", path: "/contact", tooltip: "Get In Touch" },
];
export const workSubNav: NavItem[] = [
  { id: "software-dev", label: "Software Dev", icon: "Code", path: "/work/software-dev", tooltip: "Web, mobile, tools" },
  { id: "game-dev", label: "Game Dev", icon: "Gamepad", path: "/work/game-dev", tooltip: "Godot projects" },
  { id: "graphic-design", label: "Design", icon: "Palette", path: "/work/graphic-design", tooltip: "Graphic + UI work" },
];
```

- [ ] **Step 6: Verify routes pass**

Run: `node scripts/verify-routes.mjs`
Expected: PASS

Run: `npm run build` (tsc && vite build)
Expected: PASS — no type errors, no missing imports.

- [ ] **Step 7: Commit**

```bash
git add src/App.tsx src/data/navigation.ts src/pages/WorkHubPage.tsx
git commit -m "feat: migrate IA to /work hub + 3 domain routes with redirects"
```

---

### Task 2: Home Page Refactor (5 sections)

**Files:**
- Modify: `src/pages/ProfilePage.tsx:1-113`
- Modify: `src/data/profile.ts:42-46` (optional reelUrl)
- Modify: `src/types/index.ts:21-32` (add reelUrl)

**Interfaces:**
- Consumes: `profile` (`types/index.ts:21`), `getFeaturedProjects`→ `getFeaturedProject` (single), `getProjects` for counts.
- Produces: Home now exports 5 sections: Hero, Practice teasers, Featured single, About teaser, Footer CTA.

- [ ] **Step 1: Write failing check**

```js
// scripts/verify-home.mjs
import fs from 'fs';
const s = fs.readFileSync('src/pages/ProfilePage.tsx','utf8');
const checks = ['About teaser', 'Footer CTA', 'Featured project', 'getFeaturedProject', 'profile.portraitUrl'];
const missing = checks.filter(c => !s.includes(c));
if (s.includes('renderRichText(profile.bio)')) { console.log('FAIL still has full bio on Home'); process.exit(1); }
if (missing.length) { console.error('FAIL missing:', missing); process.exit(1); }
console.log('PASS');
```

Run: `node scripts/verify-home.mjs` → Expected FAIL before refactor.

- [ ] **Step 2: Add profile.reelUrl type + data**

Modify `src/types/index.ts:27` add `reelUrl?: string` to Profile interface.

- [ ] **Step 3: Implement getFeaturedProject helper**

Modify `src/data/projects/index.ts:16-18` add:

```ts
export function getFeaturedProject() {
  const featured = projects.filter(p => p.featured).sort((a,b)=>a.order-b.order);
  return featured[0] ?? null;
}
```

Keep `getFeaturedProjects` for backwards compat or remove.

- [ ] **Step 4: Refactor ProfilePage to 5 sections**

Structure per spec Task 3.1:
1. Keep `<HeroSnake name headline portraitUrl reelUrl />` (extend HeroSnake props if needed to accept reelUrl optional — if reelUrl, show video placeholder else portrait).
2. Practice teasers: map `profile.modePortals` but link to `/work/${portal.mode}` (was `/${portal.mode}`), add count badge.
3. Featured single: use `getFeaturedProject()` — large ledger-hero with `previewImage` left, title/tagline right, link to `/work/${slug}` with `.btn-primary`.
4. About teaser NEW: 2-col, truncate bio to first 2 sentences, show portraitUrl small, link to `/about`.
5. Footer CTA: expand to include `profile.socialLinks` + email + `Let's talk → /contact` as `.btn`.

Follow token constraints — use `ledger-row/title/index/meta`, `tag`, `btn-primary`, `--space-*`.

- [ ] **Step 5: Verify**

Run: `node scripts/verify-home.mjs` → PASS
Run: `npm run build` → PASS

- [ ] **Step 6: Commit**

```bash
git add src/pages/ProfilePage.tsx src/data/projects/index.ts src/types/index.ts src/data/profile.ts
git commit -m "feat: refactor Home to 5 sections (hero, teasers, flagship, about teaser, footer CTA)"
```

---

### Task 3: Domain Work Pages (`/work/*` — mint flow)

**Files:**
- Create: `src/pages/DomainWorkPage.tsx`
- Delete/Refactor: `src/pages/WorksPage.tsx:1-68`, `src/pages/SoftwareDevPage.tsx`, `src/pages/GameDevPage.tsx`, `src/pages/GraphicDesignPage.tsx` (make re-export or delete)
- Modify: `src/tokens/filter.css` (if needed, no change expected)

**Interfaces:**
- Consumes: `Mode`, `getProjects(mode: Mode)` → `Project[]`
- Produces: `DomainWorkPage({ mode: Mode })` rendering Intro, Tabs, Grid, CTA.

- [ ] **Step 1: Write failing check**

```js
import fs from 'fs';
const ok = fs.existsSync('src/pages/DomainWorkPage.tsx');
if (!ok) { console.error('FAIL DomainWorkPage missing'); process.exit(1); }
const s = fs.readFileSync('src/pages/DomainWorkPage.tsx','utf8');
if (!s.includes('Domain filter') && !s.includes('filter-row')) { console.error('FAIL no filter tabs'); process.exit(1); }
console.log('PASS');
```

Expected FAIL before creation.

- [ ] **Step 2: Create DomainWorkPage**

```tsx
import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { getProjects } from "../data";
import type { Mode } from "../types";

const modeMeta: Record<Mode, { title: string; intro: string; label: string }> = {
  "software-dev": { title: "SOFTWARE", intro: "Web, mobile, tools — shipped with React, Node, and Postgres.", label: "Software Dev" },
  "game-dev": { title: "GAME DEV", intro: "Godot projects — prototypes that play before they polish.", label: "Game Dev" },
  "graphic-design": { title: "DESIGN", intro: "Graphic + UI work — identities, print, and screen.", label: "Design" },
};
const order: Mode[] = ["software-dev","game-dev","graphic-design"];

export function DomainWorkPage({ mode }: { mode: Mode }) {
  usePageMeta(modeMeta[mode].label);
  const projects = getProjects(mode);
  return (
    <PageReveal title={modeMeta[mode].title}>
      {/* Intro copy */}
      <section>
        <p className="section-label">{modeMeta[mode].label}</p>
        <p className="font-display text-[1rem] leading-[1.7] max-w-[65ch] opacity-[var(--muted-opacity)]">{modeMeta[mode].intro}</p>
      </section>
      {/* Domain filter tabs as links */}
      <section className="mt-[var(--space-md)]">
        <div className="filter-row" role="group" aria-label="Filter works by mode">
          {order.map(m => (
            <Link key={m} to={`/work/${m}`} className="filter-tag" aria-current={mode===m ? "page" : undefined}>{modeMeta[m].label}</Link>
          ))}
        </div>
      </section>
      {/* Project grid */}
      <section className="mt-[var(--space-lg)]">
        {projects.length===0 ? (
          <div className="empty-state-title">Nothing here yet.</div>
        ) : projects.map((project,i)=>(
          <Link key={project._id} to={`/work/${project.slug.current}`} className="no-underline">
            <article className="ledger-row">
              <div className="ledger-index">{String(i+1).padStart(2,"0")}</div>
              <div>
                <h3 className="ledger-title">{project.title}</h3>
                <div className="ledger-meta">{project.role ?? modeMeta[mode].label} — {project.year} {project.technologies.slice(0,3).join(" — ")}</div>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </PageReveal>
  );
}
```

Wrap with `<main data-mode={mode}>` inside PageReveal if needed for rider activation.

- [ ] **Step 3: Remove old pages**

Delete `WorksPage.tsx`, `SoftwareDevPage.tsx`, `GameDevPage.tsx`, `GraphicDesignPage.tsx` or replace with:

```tsx
// SoftwareDevPage.tsx (temp re-export until removed)
export { DomainWorkPage as SoftwareDevPage } from "./DomainWorkPage";
```

Better to delete and keep only redirects in App.tsx.

- [ ] **Step 4: Verify**

Run: `node -e "import('fs').then(fs=>console.log(fs.existsSync('src/pages/DomainWorkPage.tsx')))"` → true
Run: `npm run build` → PASS

- [ ] **Step 5: Commit**

```bash
git add src/pages/DomainWorkPage.tsx src/pages/WorksPage.tsx src/pages/SoftwareDevPage.tsx src/pages/GameDevPage.tsx src/pages/GraphicDesignPage.tsx
git commit -m "feat: add DomainWorkPage for /work/* mint flow, remove legacy works pages"
```

---

### Task 4: Project Detail Restructure (peach — 5 sections)

**Files:**
- Modify: `src/pages/WorkDetailPage.tsx:1-302`
- Modify: `src/tokens/works.css` (if needed for spec strip)

**Interfaces:**
- Consumes: `Project` fields `title, role, technologies, year, client, duration, status, platform, problem, solution, highlights, metrics, caseStudy, images, clientSites, relatedSlugs` + `getProjects`, `getProjectBySlug`
- Produces: 5 anchored sections: Header, Context, Process, Outcome, Next project.

- [ ] **Step 1: Write failing check**

```js
import fs from 'fs';
const s = fs.readFileSync('src/pages/WorkDetailPage.tsx','utf8');
const must = ['Context', 'Process', 'Outcome', 'Next project', 'Header'];
const missing = must.filter(m=>!s.includes(m));
if (missing.length) { console.error('FAIL missing sections', missing); process.exit(1); }
if (s.includes('to="/works"')) { console.error('FAIL still links to /works'); process.exit(1); }
console.log('PASS');
```

Expected FAIL before refactor.

- [ ] **Step 2: Restructure WorkDetailPage**

Sections in order:
1. **Header:** `Title, role, tools, year` — specRows meta (year, role, discipline, client, duration, status, platform) + title + tagline + description + technologies tags + links. Use `<dl className="work-spec">`.
2. **Context:** Block with `<h2>Context</h2>` + `project.problem` + `project.description`. Hide if no problem.
3. **Process:** `<h2>Process</h2>` + `project.solution` + `highlights` + `caseStudy` filtered for process-like headings + images preview. Include `WorkPreviewFrame` / `ClientSitesCarousel` here or keep preview under header — pick header proximity but anchor Process still.
4. **Outcome:** `<h2>Outcome</h2>` + `metrics` (By the numbers) + gallery of `images` (remaining) + `shortDescription`.
5. **Next project:** Replace "More in {label}" with single Next: `getProjects(mode).find after current circular` + `<Link to={`/work/${next.slug.current}`}>Next project →</Link>` + `Back to /work/{mode}`.

Update all `to="/works/${slug}"` → `to="/work/${slug}"` and `to="/works"` → `to="/work"`.

Add `id="context"` etc. for ToC anchors, optional sticky ToC: `<nav aria-label="Case study sections"><a href="#context">Context</a> ...`.

Hide empty sections with `if (!project.problem) return null` pattern.

Keep `data-mode={project.mode}` wrapper and `isGameDev`/`isGraphicDesign` rider classes.

- [ ] **Step 3: Verify**

Run: `node scripts/verify-detail.mjs` (the check above) → PASS
Run: `npm run build` → PASS

- [ ] **Step 4: Commit**

```bash
git add src/pages/WorkDetailPage.tsx
git commit -m "feat: restructure WorkDetailPage to Header/Context/Process/Outcome/Next"
```

---

### Task 5: About Page Rebuild (pink — 5 sections)

**Files:**
- Modify: `src/pages/AboutPage.tsx`
- Modify: `src/data/experience.ts`, `src/data/education.ts`, `src/data/skills.ts` (read only, no write unless needed)

**Interfaces:**
- Consumes: `profile`, `skills` (filtered by mode), `experience`, `education`, `projectCategories/services`
- Produces: 5 sections: Intro, Skills & stack, Process, Timeline since 2014, CTA.

- [ ] **Step 1: Write failing check**

```js
import fs from 'fs';
const s = fs.readFileSync('src/pages/AboutPage.tsx','utf8');
if (!s.includes('How I approach work') && !s.includes('Process')) { console.error('FAIL no Process section'); process.exit(1); }
if (!s.includes('See the work') && !s.includes('CTA')) { console.error('FAIL no CTA'); process.exit(1); }
if (!s.includes('Since 2014') && !s.includes('Timeline')) { console.error('FAIL no Timeline'); process.exit(1); }
console.log('PASS');
```

Expected FAIL.

- [ ] **Step 2: Rebuild AboutPage**

Order:
1. **Intro:** `Who I am, in one line` — `profile.name` + `profile.headline` split to one liner + `profile.bio` first sentence.
2. **Skills & stack:** 3-col grid from `getSkills` grouped by `mode` — each column lists `skill.name` as `[ tag ]` (states.css). Pull categories from `skills.ts`.
3. **Process:** NEW — 3 steps from `services.ts` or hardcode: `01 Discover — brief, constraints, references` `02 Build — prototype, iterate, test` `03 Ship — document, deploy, hand off`. Use `ledger-row` minimal variant.
4. **Timeline:** Merge `[...experience, ...education].sort by startDate` — vertical line: left year mono, right title/meta/highlights. Label "Since 2014" (earliest startDate). Use `section-label` + rule dividers.
5. **CTA:** `<Link to="/work" className="btn-primary">See the work</Link>` + mono sublabel.

Remove old 7 sections with artefacts and heavy art overlays — keep minimal art if desired but no new tokens.

- [ ] **Step 3: Verify**

Run: `node scripts/verify-about.mjs` → PASS
Run: `npm run build` → PASS

- [ ] **Step 4: Commit**

```bash
git add src/pages/AboutPage.tsx
git commit -m "feat: rebuild About to 5 sections (intro, skills, process, timeline, CTA)"
```

---

### Task 6: Contact Page + Vercel API (beige — 4 sections)

**Files:**
- Modify: `src/pages/ContactPage.tsx`
- Create: `api/contact.ts` (Vercel Serverless Function)
- Create/Modify: `src/lib/validateContact.ts` (optional)
- Modify: `package.json` (add `resend` if using, or `zod`)

**Interfaces:**
- Consumes: `contactInfo`, `profile.socialLinks`, `Resend` API
- Produces: `ContactPage` with 4 sections + `POST /api/contact` endpoint.

- [ ] **Step 1: Write failing check**

```js
import fs from 'fs';
const s = fs.readFileSync('src/pages/ContactPage.tsx','utf8');
if (!s.includes('Direct info') && !s.includes('contactInfo')) { console.error('FAIL missing Direct info'); process.exit(1); }
if (!s.includes('Social links') && !s.includes('socialLinks')) { console.error('FAIL missing Social links'); process.exit(1); }
if (!fs.existsSync('api/contact.ts')) { console.error('FAIL api/contact.ts missing'); process.exit(1); }
console.log('PASS');
```

Expected FAIL.

- [ ] **Step 2: Create api/contact.ts**

```ts
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(20).max(5000),
  subject: z.string().optional(), // honeypot
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  if (parsed.data.subject) return res.status(200).json({ ok: true }); // honeypot
  const { name, email, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? 'quayedavid245@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev';

  if (!apiKey) {
    console.log('Contact form submission (no RESEND_API_KEY):', { name, email, message });
    return res.status(200).json({ ok: true, dev: true });
  }

  const { Resend } = await import('resend');
  const resend = new Resend(apiKey);
  await resend.emails.send({
    from, to, subject: `Portfolio contact from ${name}`, replyTo: email,
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  return res.status(200).json({ ok: true });
}
```

Add `resend` to dependencies: `npm install resend zod` and `npm install -D @vercel/node`.

Set env example: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` in `.env.example`.

- [ ] **Step 3: Rebuild ContactPage to 4 sections**

Structure:
1. **Intro line:** "Have something to build? Let's talk — I reply within 24 hours." as `font-display` + mono label.
2. **Contact form:** Use `react-hook-form` + `zodResolver(schema)` with fields name/email/message + hidden subject honeypot. On submit, `fetch('/api/contact', {method:'POST', body: JSON.stringify(data)})`. Show `.loading` while pending, `.alert` on success/error (states.css). Use `forms.css` primitives.
3. **Direct info:** `contactInfo.email` (mailto) + `contactInfo.phone` (tel) as mono rows.
4. **Social links:** `profile.socialLinks` mapped to `<a>` with `hover:text-[var(--accent)]` + `target="_blank"`.

No new tokens — reuse `field`, `field-label`, `field-input`, `btn-primary`, `alert`.

- [ ] **Step 4: Verify**

Run: `node scripts/verify-contact.mjs` → PASS
Run: `npm run build` → PASS
Test API locally: `curl -X POST http://localhost:5173/api/contact -H "Content-Type: application/json" -d '{"name":"Test","email":"a@b.com","message":"Hello this is a long enough message"}'` (after `npm run dev` with mocked handler).

- [ ] **Step 5: Commit**

```bash
git add src/pages/ContactPage.tsx api/contact.ts src/lib/validateContact.ts package.json .env.example
git commit -m "feat: rebuild Contact to 4 sections + Vercel contact API with Resend"
```

---

### Task 7: Polish — Sitemap, Metadata, Build Verification

**Files:**
- Modify: `generate-sitemap.js` (if exists)
- Modify: `vercel.json` (redirects for legacy routes)
- Modify: `src/lib/usePageMeta.ts` titles per new routes
- Modify: `index.html` meta + `public/robots.txt` if needed

**Interfaces:**
- Consumes: All routes from Task 1.

- [ ] **Step 1: Update generate-sitemap.js**

Ensure sitemap lists: `/`, `/about`, `/work`, `/work/software-dev`, `/work/game-dev`, `/work/graphic-design`, `/work/:slug` per project, `/contact`. Remove old `/software-dev` etc. at root and `/works`.

- [ ] **Step 2: Update vercel.json redirects**

```json
{
  "redirects": [
    { "source": "/works", "destination": "/work", "permanent": true },
    { "source": "/works/:slug", "destination": "/work/:slug", "permanent": true },
    { "source": "/software-dev", "destination": "/work/software-dev", "permanent": true },
    { "source": "/game-dev", "destination": "/work/game-dev", "permanent": true },
    { "source": "/graphic-design", "destination": "/work/graphic-design", "permanent": true },
    { "source": "/projects", "destination": "/work", "permanent": true }
  ]
}
```

- [ ] **Step 3: Verify build & contrast**

Run: `npm run lint` → PASS (max 0 warnings)
Run: `npm run build` → PASS
Manually check contrast: accents `#4f9c66,#cf8a44,#5a8dbc` against `#0b0b0a` and `#f0efe9` via browser or tool — log results.

- [ ] **Step 4: Commit**

```bash
git add generate-sitemap.js vercel.json src/lib/usePageMeta.ts
git commit -m "chore: update sitemap and vercel redirects, verify build"
```

---

## Self-Review

**Spec coverage:**
- Sitemap image `Home → About|Work|Contact → Software/Game/Design → Project detail` → Task 1 + Task 2-6. All 6 pages covered.
- Image 1 Contact 4 sections → Task 6. ✓
- Image 2 About 5 sections → Task 5. ✓
- Image 3 Home 5 sections → Task 2. ✓
- Image 4 Detail 5 sections → Task 4. ✓
- Image 5 Mint flow adapted as domain tabs as links (not state filter) per Q1 decision → Task 3. ✓
- Tokens `src/tokens` reuse → Global Constraints + each task. ✓
- Local data `src/data` not Sanity → Global Constraints + Task 2-5 data mappings. ✓
- Q3 Home teaser → Task 2 step 4. ✓
- Q4 Resend API → Task 6 step 2. ✓
- Q5 No image pastels → Global Constraints. ✓

**Placeholder scan:** No TBD/TODO — all steps have explicit code, paths, commands.

**Type consistency:** `Mode` union `game-dev|graphic-design|software-dev` used consistently; `Project` fields match `types/index.ts:132`; `NavItem` shape unchanged; `getProjects(mode)` vs `getFeaturedProject()` signatures aligned.

---

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-09-09-portfolio-sitemap-refactor.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

Which approach?
