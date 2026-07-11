# Task 8: Update App.tsx routing

**Files:**
- Modify: `src/App.tsx`

## Requirements

1. Add imports for WorksPage and AboutPage after the existing `import { ProfilePage }` line:

```typescript
import { WorksPage } from "@/pages/WorksPage";
import { AboutPage } from "@/pages/AboutPage";
```

2. Add routes after the `/` route:

```typescript
<Route path="/works" element={<WorksPage />} />
<Route path="/about" element={<AboutPage />} />
```

The routes should be placed between the `/` route and the `/game-dev` route, so the order is:
```
/         → ProfilePage
/works    → WorksPage
/about    → AboutPage
/game-dev → GameDevPage
...
```

Keep all existing routes unchanged.

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add src/App.tsx
git commit -m "feat(routes): add /works and /about routes"
```
