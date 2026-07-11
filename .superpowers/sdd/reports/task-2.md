# Task 2: Add `getAllProjects()` and `getFeaturedProjects()` to data layer

**Status:** Complete

## Changes

**File modified:** `src/data/content.ts`

Two new exported functions were added after `getProjects()` (line 583):

- `getAllProjects()` — returns a shallow copy of all projects sorted by `order`
- `getFeaturedProjects()` — returns featured-only projects (where `featured` is truthy), sorted by `order`

Both use the existing `projects` array and `Project` type already defined in the file.

## Verification

- `npx tsc --noEmit` passed with no errors

## Commit

`8afed64` — `feat(data): add getAllProjects and getFeaturedProjects helpers`
