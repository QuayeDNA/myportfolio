import { Heading } from "./Heading";

export default { title: "Heading" };

export const Level1 = () => <Heading level={1}>Level 1 Heading</Heading>;
export const Level2 = () => <Heading level={2}>Level 2 Heading</Heading>;
export const Level3 = () => <Heading level={3}>Level 3 Heading</Heading>;
export const Level4 = () => <Heading level={4}>Level 4 Heading</Heading>;

export const AllLevels = () => (
  <div className="space-y-4">
    <Heading level={1}>Level 1 — Display</Heading>
    <Heading level={2}>Level 2 — Section</Heading>
    <Heading level={3}>Level 3 — Subsection</Heading>
    <Heading level={4}>Level 4 — Minor</Heading>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Heading</h2>
      <p className="font-sans text-sm text-text-muted">Section headers using --font-display. No decorative fluff.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">level</span>: 1 | 2 | 3 | 4 (default: 1)</p>
        <p><span className="text-accent">as</span>: "h1" | "h2" | "h3" | "h4" | "span" | "p" (optional, inferred from level)</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Heading level={2}>Section Title</Heading>`}</pre>
    </div>
  </div>
);
