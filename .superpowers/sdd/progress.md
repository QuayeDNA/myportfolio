# Works Showcase Plan (2026-08-10)

Plan: docs/superpowers/plans/2026-08-10-works-showcase.md
Branch: main (user chose direct commits)

## Pre-flight infra fix (approved by user)

`npm run lint` was broken repo-wide before this plan (pre-existing). Per user
decision, fixed as a prerequisite:

- Commit `6658522` "fix: repair lint tooling and split context providers from hooks"
  - Rewrote `eslint.config.js` as a valid flat config (FlatCompat +
    eslint-recommended + typescript-eslint/recommended); ignored `.sanity`;
    gave `generate-sitemap.js` node globals.
  - Dropped `--ext ts,tsx` from the `lint` script (invalid in flat-config mode).
  - Split `ModeContext.tsx` -> `ModeContext.ts` + `ModeProvider.tsx` and
    `ThemeContext.tsx` -> `ThemeContext.ts` + `ThemeProvider.tsx` to clear
    react-refresh/only-export-components warnings; updated App.tsx imports.
  - Verified: `npm run lint` and `npm run build` both pass.

## Interruption / repo recovery (2026-08-10)

While dispatching Task 2, the session was interrupted mid-run. The Task 2
implementer subagent had already committed successfully (`87468dd`), but the
`refs/heads/main` file was found corrupted (NUL bytes) plus a stale lock, and
the index had been rebuilt so git reported "no commits yet". Recovered without
data loss:

- Reflog showed the full history intact ending at `87468dd`.
- Recreated `refs/heads/main` at `87468dd`, ran a mixed `git reset` to restore
  the index to match HEAD (working tree untouched).
- Verified `git log`, `git status`, `npm run build`, and `npm run lint` all
  healthy. Workspace backup of the index stored/removed in temp.

## Task status

- [x] Task 1: ImageWithFallback component (commit c773da3)
- [x] Task 2: works.css preview-block styles (commit 87468dd)
  - works.css matches plan verbatim; `@import "./tokens/works.css";` added to
    index.css after snake.css; build + lint pass.
- [x] Task 3: WorkDetailPage (commit 6ffb428)
  - File matches plan verbatim; build + lint pass (re-verified by lead).
- [x] Task 4: Wire route + project links (commit 501158f)
  - Route + both row links verified in the committed diff; build + lint pass.
  - NOTE: commit swept in pre-existing import-path changes in WorksPage/
    ProfilePage (`../data/content` -> `../data`) that were already in the
    working tree from the user's data refactor. Harmless (imports resolve),
    but this partially captures the user's in-progress refactor.
- [x] Task 5: Final verification
  - `npm run build` + `npm run lint` both pass.
  - Browser smoke test via Playwright (13/13 checks pass): /works lists 20
    clickable rows; liveUrl project shows toggle + iframe, toggles to gallery;
    no-liveUrl project shows gallery directly with no toggle; broken local
    image paths fall back to the typographic placeholder (1) + `image
    unavailable` tags (5); unknown slug renders the 404 page; back-to-works
    links present; no page JS errors.
  - The `/works/:slug` route matches before the `*` catch-all (declared
    earlier in App.tsx), so deep links work in production.

## Plan status

All 5 tasks committed on `main`:
c773da3 Task 1, 87468dd Task 2, 6ffb428 Task 3, 501158f Task 4.
Final verification (Task 5) passed: build, lint, and 13/13 browser checks.
