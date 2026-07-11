# Task 1: Add `.page` and `.section-label` primitives to base.css

**Files:**
- Modify: `src/tokens/base.css` — append the new CSS classes at the end

## Requirements

Add these CSS classes to `src/tokens/base.css`:

```css
/* ───────── Page wrapper ───────── */
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem var(--space-xl);
}

/* ───────── Section headers ───────── */
.section-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: var(--muted-opacity);
  margin-bottom: var(--space-sm);
}
```

## Verify

Run: `npx tsc --noEmit`
Expected: No output (clean)

## Commit

```bash
git add src/tokens/base.css
git commit -m "feat(tokens): add .page and .section-label primitives"
```
