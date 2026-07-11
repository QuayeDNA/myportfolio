# Task 3: Refactor MainLayout — NavBar at top inside .page wrapper

**Files:**
- Modify: `src/layouts/MainLayout.tsx` (full rewrite)

## Requirements

Replace the entire file content with:

```tsx
import { NavBar } from "@/components/NavBar/NavBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh bg-ground text-text">
      <div className="page">
        <NavBar />
        <main>{children}</main>
      </div>
    </div>
  );
};
```

Key changes from current:
- Removed `flex flex-col` from outer div
- Wrapped content in `.page` div
- NavBar moved inside `.page` before `<main>`
- No changes to imports

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add src/layouts/MainLayout.tsx
git commit -m "refactor(layout): move NavBar to top inside .page wrapper"
```
