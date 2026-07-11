# Task 2: Add getAllProjects() and getFeaturedProjects() to data layer

**Files:**
- Modify: `src/data/content.ts` — add two new exported functions after `getProjects()`

## Requirements

Add these functions to `src/data/content.ts` after the `getProjects` function (around line 583):

```typescript
export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}
```

The `projects` array and `Project` type are already defined in this file. `Project` has a `featured?: boolean` field and an `order: number` field.

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add src/data/content.ts
git commit -m "feat(data): add getAllProjects and getFeaturedProjects helpers"
```
