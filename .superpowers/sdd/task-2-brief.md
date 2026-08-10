# Task 2: works.css preview-block styles

Implement `docs/superpowers/plans/2026-08-10-works-showcase.md` Task 2 verbatim.

Files:
- Create `src/tokens/works.css` with the EXACT CSS block in the plan (Step 1).
- Modify `src/index.css`: add `@import "./tokens/works.css";` immediately after the `@import "./tokens/snake.css";` line (Step 2).

Verification (Steps 3-4), from repo root:
1. `npm run build` — must succeed.
2. `npm run lint` — must pass with 0 warnings (`--max-warnings 0`).
3. Commit exactly the two files with the message from Step 4.

Constraints:
- The CSS must match the plan exactly — copy it verbatim, no reformatting or extra rules.
- Do not touch any other file.
- Report: the commit hash, build/lint results, and any deviations.
