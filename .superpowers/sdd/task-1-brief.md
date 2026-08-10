### Task 1: `ImageWithFallback` component

**Files:**
- Create: `src/components/ImageWithFallback.tsx`

**Interfaces:**
- Consumes: nothing (React + types only).
- Produces: `export function ImageWithFallback({ images, alt, fallback, className }: ImageWithFallbackProps): JSX.Element` where `ImageWithFallbackProps = { images: string[]; alt: string; fallback: React.ReactNode; className?: string }`. Renders `<img src={images[index]} alt={alt} className={className}>`; advances `index` on `onError`; renders `fallback` when all images failed or the array is empty. Resets its state when the `images` prop identity changes.

- [ ] **Step 1: Create the component**

Create `src/components/ImageWithFallback.tsx` with exactly:

```tsx
import { useEffect, useState } from "react";

interface ImageWithFallbackProps {
  images: string[];
  alt: string;
  fallback: React.ReactNode;
  className?: string;
}

export function ImageWithFallback({ images, alt, fallback, className }: ImageWithFallbackProps) {
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);

  useEffect(() => {
    setIndex(0);
    setExhausted(false);
  }, [images]);

  if (images.length === 0 || exhausted) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={images[index]}
      alt={alt}
      className={className}
      onError={() => {
        if (index + 1 < images.length) {
          setIndex(index + 1);
        } else {
          setExhausted(true);
        }
      }}
    />
  );
}
```

Note: the `useEffect` resets on `images` prop identity change. In the gallery each slot passes a single-element array (`images={[img]}`), so "advance" degenerates to "exhausted → fallback"; in any future single-image consumer, passing the full array gives real advance-to-next behavior.

- [ ] **Step 2: Verify typecheck**

Run: `npm run build`
Expected: `tsc` succeeds and `vite build` completes with no errors mentioning `ImageWithFallback`.

- [ ] **Step 3: Verify lint**

Run: `npm run lint`
Expected: passes with 0 warnings (`--max-warnings 0`). Note: an empty-JSX-first-line is fine; do not add comments unless lint requires.

- [ ] **Step 4: Commit**

```bash
git add src/components/ImageWithFallback.tsx
git commit -m "feat: add ImageWithFallback with advance + placeholder fallback"
```

---

