# Task 4: Wire the route and all project links

Implement `docs/superpowers/plans/2026-08-10-works-showcase.md` Task 4.

Files (Steps 1-3):
- Modify `src/App.tsx`: add `import { WorkDetailPage } from "@/pages/WorkDetailPage";` after the `WorksPage` import, and add `<Route path="/works/:slug" element={<WorkDetailPage />} />` immediately after the `/works` route.
- Modify `src/pages/WorksPage.tsx`: change `to="#"` → `to={`/works/${project.slug.current}`}` on the row link.
- Modify `src/pages/ProfilePage.tsx`: change `to="#"` → `to={`/works/${project.slug.current}`}` on the featured row link.

Read the plan's Task 4 section for exact line context. The three edit targets currently exist verbatim in the working tree (verified).

Verification:
1. `npm run build` — must succeed.
2. `npm run lint` — must pass with 0 warnings.
3. Manual smoke test (plan Step 5) is SKIPPED by you — the lead runs the dev-server smoke test separately. Do NOT start `npm run dev`.
4. Commit exactly the three files with the message from plan Step 6: `feat: route works to /works/:slug detail pages`.

Constraints:
- Make the three edits exactly as the plan specifies. Do not reformat unrelated code, do not add comments.
- Do NOT stage or commit any other file. There are pre-existing unrelated working-tree changes — leave them untouched and unstaged. Use `git add` with the explicit three-file list only, never `git add -A` or `git add .`.
- Do NOT run any `git init`, `git reset`, or `git checkout`. After committing, confirm `git log --oneline -1` shows your commit on `main`.
- Report: the commit hash, build/lint results, confirmation git log shows the commit on main, and any deviations.
