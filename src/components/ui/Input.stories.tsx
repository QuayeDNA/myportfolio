import { Input } from "./Input";

export default { title: "Input" };

export const Default = () => <Input placeholder="Type something..." />;
export const Accent = () => <Input variant="accent" placeholder="Focused input" />;
export const Disabled = () => <Input disabled value="Can't touch this" />;

export const AllVariants = () => (
  <div className="flex flex-col gap-4 max-w-sm">
    <Input placeholder="Default input" />
    <Input variant="accent" placeholder="Accent input" />
    <Input disabled value="Disabled input" />
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Input</h2>
      <p className="font-sans text-sm text-text-muted">Text input with brutalist border treatment.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "default" | "accent" (default: "default")</p>
        <p><span className="text-accent">All standard input attributes</span> (placeholder, disabled, value, onChange, etc.)</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Input
  variant="default"
  placeholder="Enter name"
/>`}</pre>
    </div>
  </div>
);
