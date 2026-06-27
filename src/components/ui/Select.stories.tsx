import { Select } from "./Select";

export default { title: "Select" };

const options = [
  { value: "1", label: "Option One" },
  { value: "2", label: "Option Two" },
  { value: "3", label: "Option Three" },
];

export const Default = () => <Select options={options} />;
export const Accent = () => <Select variant="accent" options={options} />;
export const Disabled = () => <Select disabled options={options} />;

export const AllVariants = () => (
  <div className="flex flex-col gap-4 max-w-xs">
    <Select options={options} />
    <Select variant="accent" options={options} />
    <Select disabled options={options} />
  </div>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Select</h2>
      <p className="font-sans text-sm text-text-muted">Dropdown select matching the brutalist input style.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">variant</span>: "default" | "accent" (default: "default")</p>
        <p><span className="text-accent">options</span>: {"{ value: string; label: string }[]"}</p>
        <p><span className="text-accent">All standard select attributes</span></p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
];

<Select options={options} variant="accent" />`}</pre>
    </div>
  </div>
);
