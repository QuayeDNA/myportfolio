import { Text } from "./Text";

export default { title: "Text" };

export const Body = () => (
  <Text>
    Brutalism in digital design strips everything back to raw content and
    structure. No decorative fluff — just type, grid, and intent.
  </Text>
);

export const Muted = () => (
  <Text muted>
    This text is secondary — metadata, dates, captions.
  </Text>
);

export const Mono = () => (
  <Text mono size="sm">
    console.log("hello, brutalist world");
  </Text>
);

export const AllSizes = () => (
  <div className="space-y-3">
    <Text size="lg">Large — featured body copy</Text>
    <Text size="md">Medium — default paragraph text</Text>
    <Text size="sm">Small — fine print, captions</Text>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Text</h2>
      <p className="font-sans text-sm text-text-muted">Body copy with size, emphasis, and font variants.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">size</span>: "sm" | "md" | "lg" (default: "md")</p>
        <p><span className="text-accent">muted</span>: boolean (default: false)</p>
        <p><span className="text-accent">mono</span>: boolean (default: false)</p>
        <p><span className="text-accent">as</span>: "p" | "span" | "div" (default: "p")</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Text size="md" muted>
  Secondary content here.
</Text>`}</pre>
    </div>
  </div>
);
