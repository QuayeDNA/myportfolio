import { Stack } from "./Stack";
import { Badge } from "./Badge";

export default { title: "Stack" };

export const Vertical = () => (
  <Stack gap="sm" direction="col">
    <Badge variant="accent">one</Badge>
    <Badge variant="accent">two</Badge>
    <Badge variant="accent">three</Badge>
  </Stack>
);

export const Horizontal = () => (
  <Stack gap="sm" direction="row">
    <Badge variant="accent">one</Badge>
    <Badge variant="accent">two</Badge>
    <Badge variant="accent">three</Badge>
  </Stack>
);

export const GapSizes = () => (
  <div className="space-y-8">
    <Stack gap="xs" direction="row">
      <Badge>xs</Badge>
      <Badge>xs</Badge>
    </Stack>
    <Stack gap="sm" direction="row">
      <Badge>sm</Badge>
      <Badge>sm</Badge>
    </Stack>
    <Stack gap="md" direction="row">
      <Badge>md</Badge>
      <Badge>md</Badge>
    </Stack>
    <Stack gap="lg" direction="row">
      <Badge>lg</Badge>
      <Badge>lg</Badge>
    </Stack>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Stack</h2>
      <p className="font-sans text-sm text-text-muted">Flex layout component for consistent spacing.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">direction</span>: "row" | "col" (default: "col")</p>
        <p><span className="text-accent">gap</span>: "xs" | "sm" | "md" | "lg" | "xl" (default: "md")</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Stack gap="md" direction="row">
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>`}</pre>
    </div>
  </div>
);
