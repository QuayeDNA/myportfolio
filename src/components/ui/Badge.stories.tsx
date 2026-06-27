import { Badge } from "./Badge";

export default { title: "Badge" };

export const Default = () => <Badge variant="default">default</Badge>;
export const Accent = () => <Badge variant="accent">accent</Badge>;
export const Outline = () => <Badge variant="outline">outline</Badge>;

export const AllVariants = () => (
  <div className="flex flex-wrap gap-2">
    <Badge variant="default">css</Badge>
    <Badge variant="accent">react</Badge>
    <Badge variant="outline">typescript</Badge>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Badge</h2>
      <p className="font-sans text-sm text-text-muted">Small inline label for tags, skills, and metadata.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "default" | "accent" | "outline" (default: "default")</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Badge variant="accent">React</Badge>`}</pre>
    </div>
  </div>
);
