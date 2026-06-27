import { Textarea } from "./Textarea";

export default { title: "Textarea" };

export const Default = () => (
  <Textarea placeholder="Write something..." />
);

export const Accent = () => (
  <Textarea variant="accent" placeholder="Accent textarea" />
);

export const Disabled = () => (
  <Textarea disabled value="Disabled textarea content" />
);

export const AllVariants = () => (
  <div className="flex flex-col gap-4 max-w-md">
    <Textarea placeholder="Default textarea" />
    <Textarea variant="accent" placeholder="Accent textarea" />
    <Textarea disabled value="Disabled" />
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Textarea</h2>
      <p className="font-sans text-sm text-text-muted">Multi-line text input with the same brutalist styling as Input.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "default" | "accent" (default: "default")</p>
        <p><span className="text-accent">All standard textarea attributes</span></p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Textarea
  variant="accent"
  placeholder="Your message"
/>`}</pre>
    </div>
  </div>
);
