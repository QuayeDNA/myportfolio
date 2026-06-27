import { List } from "./List";

export default { title: "List" };

const items = ["Brutalist architecture", "Raw typography", "Exposed grids", "High contrast"];

export const Bullet = () => <List variant="bullet" items={items} />;
export const Numbered = () => <List variant="number" items={items} />;
export const Divider = () => <List variant="divider" items={items} />;

export const AllVariants = () => (
  <div className="flex flex-col gap-8">
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Bullet</p>
      <List variant="bullet" items={items} />
    </div>
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Numbered</p>
      <List variant="number" items={items} />
    </div>
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Divider</p>
      <List variant="divider" items={items} />
    </div>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">List</h2>
      <p className="font-sans text-sm text-text-muted">Ordered, unordered, and divider-separated lists.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "bullet" | "number" | "divider" (default: "bullet")</p>
        <p><span className="text-accent">items</span>: string[]</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`const items = ["One", "Two", "Three"];

<List variant="divider" items={items} />`}</pre>
    </div>
  </div>
);
