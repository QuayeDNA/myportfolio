# Task 3: WorkDetailPage

Implement `docs/superpowers/plans/2026-08-10-works-showcase.md` Task 3 verbatim.

Files:
- Create `src/pages/WorkDetailPage.tsx` with the EXACT code in the plan (Step 1).

Verification (Steps 2-4), from repo root:
1. `npm run build` — must succeed (tsc typecheck).
2. `npm run lint` — must pass with 0 warnings (`--max-warnings 0`).
3. Commit exactly the one file with the message from Step 4.

Constraints:
- The code must match the plan exactly — copy it verbatim, no reformatting, no extra imports, no comments.
- Do not touch any other file.
- The data layer and types already exist in the working tree (`src/data/index.ts` exports `getProjectBySlug`, `src/types/index.ts` exports `Project`). The plan's imports `../data` and `../types` resolve correctly.
- Do NOT run `git add -A` or `git add .` — stage ONLY `src/pages/WorkDetailPage.tsx`.
- Report: the commit hash, build/lint results, and any deviations.
