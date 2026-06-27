import { Icon } from "./Icon";
import { Stack } from "./Stack";
import { Zap, Palette, Terminal, CodeXml, Globe, Mail } from "lucide-react";

export default { title: "Icon" };

export const GameDev = () => <Icon icon={Zap} />;
export const GraphicDesign = () => <Icon icon={Palette} />;
export const SoftwareDev = () => <Icon icon={Terminal} />;

export const Sizes = () => (
  <Stack direction="row" gap="sm" className="items-end">
    <Icon icon={Zap} size={14} />
    <Icon icon={Zap} size={18} />
    <Icon icon={Zap} size={24} />
    <Icon icon={Zap} size={32} />
  </Stack>
);

export const SocialIcons = () => (
  <Stack direction="row" gap="md" className="text-text-muted">
    <Icon icon={CodeXml} size={20} />
    <Icon icon={Globe} size={20} />
    <Icon icon={Mail} size={20} />
  </Stack>
);

export const Docs = () => (
  <div className="space-y-8 max-w-2xl">
    <div>
      <h2 className="font-display text-2xl font-bold text-text mb-1">Icon</h2>
      <p className="font-sans text-sm text-text-muted">Lucide icon wrapper. Drop in any Lucide icon component.</p>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Props</h3>
      <div className="font-mono text-sm text-text space-y-1">
        <p><span className="text-accent">icon</span>: LucideIcon (required)</p>
        <p><span className="text-accent">size</span>: number (default: 18)</p>
      </div>
    </div>
    <div>
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted mb-2">Usage</h3>
      <pre className="font-mono text-sm text-text bg-surface-elevated p-4 border-2 border-border overflow-x-auto">{`import { Zap } from "lucide-react";

<Icon icon={Zap} size={20} />`}</pre>
    </div>
  </div>
);
