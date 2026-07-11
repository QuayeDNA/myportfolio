# BentoGrid Retoken — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace BentoGrid content with typographic placeholders and rewrite CSS to use DESIGN.md tokens.

**Architecture:** Two files — `.tsx` (content/JSX) and `.css` (grid layout, tokens, responsive). No new files, no grid restructuring.

**Tech Stack:** React + vanilla CSS, using the tokens from `src/tokens/` (--ground, --text, --accent, --rule-width, --font-display, --font-mono).

---

### Task 1: BentoGrid.tsx — content swap to typographic placeholders

**Files:**
- Modify: `src/components/landing/BentoGrid.tsx`

- [ ] **Step 1: Rewrite BentoGrid.tsx**

Replace the old JSX content in each cell with typographic placeholders (no icons, no SVG, no bordered boxes, no colored backgrounds). Maintain existing grid class names (.bento, .cell, .cell-hero, .cell-logo, etc.).

```tsx
import "./BentoGrid.css";

export default function BentoGrid() {
  return (
    <div className="bento-wrapper">
      <div className="bento">
        <article className="cell cell-hero">
          <p className="cell-hero-name">DAVID QUAYE</p>
          <p className="cell-hero-title">DEVELOPER &amp; DESIGNER</p>
        </article>

        <article className="cell cell-logo">
          <p className="cell-logo-mark">DNA</p>
        </article>

        <article className="cell cell-labels">
          <span className="cell-label">DEV</span>
          <span className="cell-label">DESIGN</span>
          <span className="cell-label">CODE</span>
          <span className="cell-label">PLAY</span>
        </article>

        <article className="cell cell-metrics">
          <div className="metric-item">
            <span className="metric-value">12</span>
            <span className="metric-label">EXP</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">34</span>
            <span className="metric-label">PROJECTS</span>
          </div>
          <div className="metric-item metric-item--wide">
            <span className="metric-value">56</span>
            <span className="metric-label">SKILLS</span>
          </div>
        </article>

        <article className="cell cell-graph">
          <p className="graph-head">PROFICIENCY</p>
          <div className="graph-rows">
            <span className="graph-row">REACT &nbsp;████████░░ 80%</span>
            <span className="graph-row">TYPESCRIPT ██████░░░░ 60%</span>
            <span className="graph-row">DESIGN &nbsp;&nbsp;&nbsp;██████████ 100%</span>
          </div>
        </article>

        <article className="cell cell-screen">
          <p className="screen-prompt"><span className="screen-dollar">$</span> ./build.sh</p>
          <p className="screen-output">BUILDING PORTFOLIO...</p>
        </article>

        <article className="cell cell-about">
          <p className="about-heading">ABOUT</p>
          <p className="about-text">
            Full-stack developer and UI/UX designer who believes type and
            space are the only structure you need.
          </p>
        </article>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify no import errors**

Run: `npx tsc --noEmit` (will fail until CSS is rewritten — expected)

---

### Task 2: BentoGrid.css — complete token rewrite

**Files:**
- Modify: `src/components/landing/BentoGrid.css`

- [ ] **Step 1: Rewrite BentoGrid.css**

Replace the entire stylesheet. Remove all old tokens (`--color-surface`, `--color-border-strong`, `--color-accent-soft`, `--color-text-muted`, `--font-sans`, `--stroke-*`). Use only DESIGN.md tokens. Remove cell backgrounds, remove border decorations on cells, remove SVG styles, remove screen frame styles. Keep the grid layout, container query, and reduced-motion guard.

```css
.bento-wrapper {
  container-type: inline-size;
  container-name: bento;
  padding: clamp(1rem, 3vw, 2rem);
  max-width: 1200px;
  margin: 0 auto;
}

.bento {
  display: grid;
  grid-template-columns: 1.15fr 1fr 0.85fr;
  grid-template-rows: auto auto auto;
  grid-template-areas:
    "hero   logo    labels"
    "hero   metrics graph"
    "screen about   about";
  gap: clamp(0.75rem, 1.5vw, 1rem);
}

.cell {
  position: relative;
}

/* --- hero --- */
.cell-hero {
  grid-area: hero;
  min-height: 420px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.cell-hero-name {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 300;
  line-height: 0.9;
  letter-spacing: -0.02em;
  margin: 0 0 0.4rem;
  color: var(--text);
  transition: font-weight 250ms ease;
}

.cell:hover .cell-hero-name {
  font-weight: 800;
}

.cell-hero-title {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin: 0;
  color: var(--text);
  opacity: var(--muted-opacity);
  transition: color 200ms ease;
}

.cell:hover .cell-hero-title {
  color: var(--accent);
}

/* --- logo --- */
.cell-logo {
  grid-area: logo;
  display: grid;
  place-items: center;
  min-height: 130px;
}

.cell-logo-mark {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent);
  line-height: 1;
  margin: 0;
}

/* --- labels --- */
.cell-labels {
  grid-area: labels;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6rem;
  padding: 1rem;
  place-items: center;
}

.cell-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--text);
  opacity: var(--muted-opacity);
  transition: color 200ms ease;
}

.cell-label:hover {
  color: var(--accent);
  opacity: 1;
}

/* --- metrics --- */
.cell-metrics {
  grid-area: metrics;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding: 0.75rem;
}

.metric-item {
  padding: 0.75rem;
  border-bottom: var(--rule-width-hairline) solid var(--text);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.metric-item--wide {
  grid-column: span 2;
  border-bottom: none;
}

.metric-value {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 400;
  color: var(--text);
  line-height: 1;
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--text);
  opacity: var(--muted-opacity);
}

/* --- graph --- */
.cell-graph {
  grid-area: graph;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

.graph-head {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--text);
  opacity: var(--muted-opacity);
  margin: 0 0 0.75rem;
}

.graph-rows {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  flex: 1;
  justify-content: center;
}

.graph-row {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.05em;
  color: var(--text);
}

/* --- screen --- */
.cell-screen {
  grid-area: screen;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 120px;
  padding: 1.25rem;
  gap: 0.4rem;
}

.screen-prompt {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  margin: 0;
  color: var(--text);
}

.screen-dollar {
  color: var(--accent);
}

.screen-output {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  margin: 0;
  color: var(--text);
  opacity: var(--muted-opacity);
}

/* --- about --- */
.cell-about {
  grid-area: about;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 120px;
  padding: 1.25rem;
}

.about-heading {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 0.5rem;
  color: var(--text);
  line-height: 0.95;
  transition: font-weight 250ms ease;
}

.cell:hover .about-heading {
  font-weight: 300;
}

.about-text {
  font-family: var(--font-display);
  font-size: 0.9rem;
  color: var(--text);
  opacity: var(--muted-opacity);
  margin: 0;
  line-height: 1.5;
  max-width: 480px;
}

/* --- responsive --- */
@container bento (max-width: 720px) {
  .bento {
    grid-template-columns: 1fr;
    grid-template-areas:
      "hero"
      "logo"
      "labels"
      "metrics"
      "graph"
      "screen"
      "about";
  }
}

@media (prefers-reduced-motion: reduce) {
  .cell-hero-name,
  .about-heading,
  .cell-label,
  .cell-hero-title {
    transition: none;
  }
}
```

- [ ] **Step 2: Verify build**

Run: `npx tsc --noEmit`
Expected: no errors
