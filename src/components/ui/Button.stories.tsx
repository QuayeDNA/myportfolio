import { Button } from "./Button";

export default { title: "Button" };

export const Solid = () => <Button variant="solid">Solid</Button>;
export const Outline = () => <Button variant="outline">Outline</Button>;
export const Ghost = () => <Button variant="ghost">Ghost</Button>;

export const Small = () => <Button size="sm">Small</Button>;
export const Medium = () => <Button size="md">Medium</Button>;
export const Large = () => <Button size="lg">Large</Button>;

export const Disabled = () => (
  <Button disabled variant="solid">Disabled</Button>
);

export const AllVariants = () => (
  <div className="flex flex-wrap gap-4 items-end">
    <Button variant="solid">Solid</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Button</h2>
      <p className="font-sans text-sm text-text-muted">Primary action component with brutalist styling.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "solid" | "outline" | "ghost" (default: "solid")</p>
        <p><span className="text-accent">size</span>: "sm" | "md" | "lg" (default: "md")</p>
        <p><span className="text-accent">disabled</span>: boolean (inherited)</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Button variant="solid" size="md">
  Click me
</Button>`}</pre>
    </div>
  </div>
);
