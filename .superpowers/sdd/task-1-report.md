# Task 1 Report: `ImageWithFallback` component

## What I implemented

Created `src/components/ImageWithFallback.tsx` with the exact code from the task brief (verbatim, 37 lines):

- `ImageWithFallbackProps = { images: string[]; alt: string; fallback: React.ReactNode; className?: string }`
- `export function ImageWithFallback(...)` — renders `<img src={images[index]} alt={alt} className={className}>`
- Advances `index` on `onError`; sets `exhausted` when all images fail
- Renders `fallback` when `images.length === 0` or `exhausted`
- `useEffect` resets `index`/`exhausted` when the `images` prop identity changes

Code copied from the brief exactly — no additions, no comments.

## Test results

- **`npm run build`** — PASS. `tsc` succeeded and `vite build` completed (2240 modules, dist emitted). No errors mentioning `ImageWithFallback`.
- **`npm run lint`** — BLOCKED (pre-existing repo issue, not caused by this task). `eslint` fails before linting any file:
  1. `--ext` flag: "Invalid option '--ext' - perhaps you meant '-c'?" — ESLint 8.57 flat-config mode rejects the legacy flag.
  2. Config itself is broken: `TypeError: tseslint.configs.recommended is not iterable` in `eslint.config.js:10` — the config spreads `@typescript-eslint/eslint-plugin` (v7.18.0) eslintrc-style config objects into a flat-config `extends` array. `tseslint.configs.recommended` is a plain object with string `extends`, not a flat config array.

  **Workaround verification:** I ran the intended rules against the file with a throwaway flat config that correctly applies `js.configs.recommended` + `eslint-recommended` overrides + `recommended` + `react-hooks` + `react-refresh` (mirroring what `eslint.config.js` intended). Result: **0 errors, 0 warnings** (`EXIT=0`). Temp config deleted after the check.

## Files changed

- Added: `src/components/ImageWithFallback.tsx` (37 lines)
- Committed in `c773da3` (only this file staged; the other modified/untracked working-tree files are pre-existing work not related to this task)

## Self-review findings

- **Completeness:** All required props and behaviors present; matches brief code char-for-char.
- **Quality:** `React.ReactNode` is valid under `tsc` (UMD global type access from `@types/react`), consistent with the brief. Build passes.
- **YAGNI:** No extra API surface, no comments, no unused code. Minimal as specified.
- **Verbatim copy:** Confirmed — file contents equal the brief's code block.

## Concerns

- **`npm run lint` is broken for the whole repo** (`eslint.config.js` is incompatible with the installed ESLint 8.57 flat config + `@typescript-eslint` v7). This predates Task 1 and affects every subsequent task's lint step. Options: (a) fix `eslint.config.js` to a working flat config, (b) migrate to ESLint 9, or (c) leave as-is and rely on the temp-config workaround. Out of Task 1 scope — flagging for the plan owner.
- Windows LF→CRLF warning on commit is benign (repo line-ending config).
