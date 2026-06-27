import { Divider } from "./Divider";

export default { title: "Divider" };

export const Thin = () => (
  <div className="space-y-4">
    <div className="h-8 bg-surface-elevated" />
    <Divider weight="sm" />
    <div className="h-8 bg-surface-elevated" />
  </div>
);

export const Medium = () => (
  <div className="space-y-4">
    <div className="h-8 bg-surface-elevated" />
    <Divider weight="md" />
    <div className="h-8 bg-surface-elevated" />
  </div>
);

export const Thick = () => (
  <div className="space-y-4">
    <div className="h-8 bg-surface-elevated" />
    <Divider weight="lg" />
    <div className="h-8 bg-surface-elevated" />
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Divider</h2>
      <p className="font-sans text-sm text-text-muted">Horizontal rule with configurable thickness.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">weight</span>: "sm" | "md" | "lg" (default: "md")</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Divider weight="md" />`}</pre>
    </div>
  </div>
);
