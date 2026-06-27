import { Card } from "./Card";
import { Text } from "./Text";

export default { title: "Card" };

export const Bordered = () => (
  <Card variant="bordered">
    <Text>A bordered card with default padding.</Text>
  </Card>
);

export const Elevated = () => (
  <Card variant="elevated">
    <Text>An elevated card with a lighter surface.</Text>
  </Card>
);

export const AllPaddings = () => (
  <div className="space-y-4">
    <Card pad="sm">
      <Text size="sm">Small padding — compact</Text>
    </Card>
    <Card pad="md">
      <Text>Medium padding — standard</Text>
    </Card>
    <Card pad="lg">
      <Text>Large padding — generous</Text>
    </Card>
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Card</h2>
      <p className="font-sans text-sm text-text-muted">Bordered container for grouping content.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "bordered" | "elevated" (default: "bordered")</p>
        <p><span className="text-accent">pad</span>: "sm" | "md" | "lg" (default: "md")</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`<Card variant="bordered" pad="md">
  <Text>Content here</Text>
</Card>`}</pre>
    </div>
  </div>
);
