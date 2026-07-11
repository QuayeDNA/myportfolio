# Task 5: Rewrite Home page — hero + featured works

**Status:** Complete

## Summary

Replaced `src/pages/ProfilePage.tsx`:

- **Removed** `BentoGrid` import and usage
- **Added** hero section with "DAVID QUAYE" display heading and "DEVELOPER & DESIGNER" subtitle
- **Added** featured works ledger using `getFeaturedProjects()` from Task 2
- **Added** empty state (`"Nothing here yet."`) when no featured projects exist
- Uses `.ledger-row`, `.ledger-index`, `.ledger-title`, `.ledger-meta` primitives from `ledger.css`
- Uses `.section-label` from `base.css`
- Uses `.empty-state-title` from `states.css`
- Uses `<Link>` from react-router-dom with `to="#"` (placeholder for future routing)
- Projects show index, title, mode label, and up to 3 technologies as a dash-separated list

## Verification

- `npx tsc --noEmit` — clean (no output)

## Commit

```
c9d6bdb feat(home): replace BentoGrid with hero + featured works ledger
```
