# Task 9: Delete BentoGrid files

**Files:**
- Delete: `src/components/landing/BentoGrid.tsx`
- Delete: `src/components/landing/BentoGrid.css`

## Requirements

1. Delete both BentoGrid files
2. If the `src/components/landing/` directory is now empty, also delete it
3. Check `src/index.css` for any stale `@source` references pointing to `landing/` or `ComingSoonHero/` — if found, remove them
4. Run `npx tsc --noEmit` to verify nothing imports from the deleted files
5. Commit

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add -A
git commit -m "cleanup: remove BentoGrid directory and stale references"
```
