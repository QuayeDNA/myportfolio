import { usePageMeta } from "../lib/usePageMeta";
import { useMode, type Mode } from "../contexts/ModeContext";
import { useTheme } from "../contexts/ThemeContext";
import {
  Button, Heading, Text, Badge, Card, Divider, Stack,
  Input, Textarea, Link, List, Icon, Select,
} from "../components/ui";
import { PageReveal } from "../components/ui/PageReveal";
import { Zap, Palette, Terminal, CodeXml, Globe, Mail } from "lucide-react";

const modes: { value: Mode; label: string }[] = [
  { value: "game-dev", label: "Game Dev" },
  { value: "graphic-design", label: "Graphic Design" },
  { value: "software-dev", label: "Software Dev" },
];

const sampleItems = ["Typography matters", "Grids are structural", "Contrast is king", "Spacing is rhythm"];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-b-2 border-border pb-2 mb-6">
      <Heading level={2} as="h2">{children}</Heading>
    </div>
  );
}

function VariantRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Text size="sm" muted mono className="mb-2">{label}</Text>
      <div className="flex flex-wrap gap-3 items-center">
        {children}
      </div>
    </div>
  );
}

export function DesignSystemPage() {
  usePageMeta("Design System");
  const { mode, setMode } = useMode();
  const { theme, setTheme } = useTheme();

  return (
    <PageReveal title="DESIGN SYSTEM">
    <div className="max-w-4xl mx-auto space-y-16 py-8">
      {/* Header */}
      <section className="space-y-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <Heading level={1}>Design System</Heading>
            <Text muted className="mt-2">Brutalist primitives · Mode-aware tokens · Theme-agnostic</Text>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="flex gap-2">
              {modes.map((m) => (
                <Button
                  key={m.value}
                  variant={mode === m.value ? "solid" : "outline"}
                  size="sm"
                  onClick={() => setMode(m.value)}
                >
                  {m.label}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                variant={theme === "dark" ? "solid" : "outline"}
                size="sm"
                onClick={() => setTheme("dark")}
              >
                Dark
              </Button>
              <Button
                variant={theme === "light" ? "solid" : "outline"}
                size="sm"
                onClick={() => setTheme("light")}
              >
                Light
              </Button>
            </div>
          </div>
        </div>
        <Divider weight="lg" />
      </section>

      {/* Typography */}
      <section className="space-y-6">
        <SectionTitle>Typography</SectionTitle>

        <div className="space-y-4">
          <Heading level={1}>Heading 1 — Display</Heading>
          <Heading level={2}>Heading 2 — Section Title</Heading>
          <Heading level={3}>Heading 3 — Subsection</Heading>
          <Heading level={4}>Heading 4 — Minor Heading</Heading>
        </div>

        <Divider weight="sm" />

        <div className="space-y-3">
          <Text size="lg">Large body — featured or lead copy. Built with the sans font stack, leading relaxed for comfortable reading across devices.</Text>
          <Text size="md">Medium body — the default paragraph size. Brutalism strips decoration, so every word earns its place. No fluff, just structure and intent.</Text>
          <Text size="sm">Small body — secondary information, captions, and metadata. Still legible at small scales.</Text>
          <Text size="sm" mono>Monospace — code snippets, technical terms, and data. Uses JetBrains Mono for clarity.</Text>
          <Text size="md" muted>Muted text — less emphasis, perfect for dates, subtitles, and supplementary context.</Text>
        </div>
      </section>

      {/* Color Palette */}
      <section className="space-y-6">
        <SectionTitle>Color Palette</SectionTitle>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Surface", token: "bg-surface" },
            { name: "Surface Elevated", token: "bg-surface-elevated" },
            { name: "Accent", token: "bg-accent" },
            { name: "Accent Soft", token: "bg-accent-soft" },
          ].map((c) => (
            <Card key={c.name} pad="sm">
              <div className={`h-12 w-full ${c.token} border-2 border-border mb-2`} />
              <Text size="sm" mono>{c.name}</Text>
              <Text size="sm" muted mono>{c.token}</Text>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border bg-surface" />
            <Text size="sm" mono>--color-surface</Text>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border bg-surface-elevated" />
            <Text size="sm" mono>--color-surface-elevated</Text>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-accent bg-accent" />
            <Text size="sm" mono>--color-accent</Text>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border bg-accent-soft" />
            <Text size="sm" mono>--color-accent-soft</Text>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border" />
            <Text size="sm" mono>--color-border</Text>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-[3px] border-border-strong" />
            <Text size="sm" mono>--color-border-strong</Text>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="space-y-6">
        <SectionTitle>Buttons</SectionTitle>
        <VariantRow label="Variants">
          <Button variant="solid">Solid</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </VariantRow>
        <VariantRow label="Sizes">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </VariantRow>
        <VariantRow label="States">
          <Button variant="solid">Active</Button>
          <Button variant="solid" disabled>Disabled</Button>
        </VariantRow>
      </section>

      {/* Badges */}
      <section className="space-y-6">
        <SectionTitle>Badges</SectionTitle>
        <VariantRow label="Variants">
          <Badge variant="default">Default</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="outline">Outline</Badge>
        </VariantRow>
        <VariantRow label="Usage">
          <Badge variant="accent">React</Badge>
          <Badge variant="outline">TypeScript</Badge>
          <Badge variant="default">v19</Badge>
        </VariantRow>
      </section>

      {/* Cards */}
      <section className="space-y-6">
        <SectionTitle>Cards</SectionTitle>
        <VariantRow label="Variants">
          <Card variant="bordered" pad="md" className="max-w-xs">
            <Text>Bordered card with standard padding.</Text>
          </Card>
          <Card variant="elevated" pad="md" className="max-w-xs">
            <Text>Elevated card with lighter surface.</Text>
          </Card>
        </VariantRow>
        <VariantRow label="Padding">
          <Card variant="bordered" pad="sm" className="max-w-[200px]">
            <Text size="sm">Compact</Text>
          </Card>
          <Card variant="bordered" pad="md" className="max-w-[200px]">
            <Text size="sm">Standard</Text>
          </Card>
          <Card variant="bordered" pad="lg" className="max-w-[200px]">
            <Text size="sm">Generous</Text>
          </Card>
        </VariantRow>
      </section>

      {/* Inputs */}
      <section className="space-y-6">
        <SectionTitle>Inputs</SectionTitle>
        <VariantRow label="Text Input">
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Input placeholder="Default input" />
            <Input variant="accent" placeholder="Accent input" />
            <Input disabled value="Disabled" />
          </div>
        </VariantRow>
        <VariantRow label="Textarea">
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Textarea placeholder="Default textarea" />
            <Textarea variant="accent" placeholder="Accent textarea" />
          </div>
        </VariantRow>
        <VariantRow label="Select">
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Select options={[{ value: "1", label: "Default" }, { value: "2", label: "Option" }]} />
            <Select variant="accent" options={[{ value: "1", label: "Accent" }, { value: "2", label: "Option" }]} />
          </div>
        </VariantRow>
      </section>

      {/* Links */}
      <section className="space-y-6">
        <SectionTitle>Links</SectionTitle>
        <VariantRow label="Variants">
          <p className="font-sans text-text">
            Text with an <Link href="#">inline link</Link> inside.
          </p>
          <Link variant="underline" href="#">Underline link</Link>
          <Link variant="button" href="#">Button link</Link>
        </VariantRow>
      </section>

      {/* Lists */}
      <section className="space-y-6">
        <SectionTitle>Lists</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Text size="sm" muted mono className="mb-2">Bullet</Text>
            <List variant="bullet" items={sampleItems} />
          </div>
          <div>
            <Text size="sm" muted mono className="mb-2">Numbered</Text>
            <List variant="number" items={sampleItems} />
          </div>
          <div>
            <Text size="sm" muted mono className="mb-2">Divider</Text>
            <List variant="divider" items={sampleItems} />
          </div>
        </div>
      </section>

      {/* Dividers */}
      <section className="space-y-6">
        <SectionTitle>Dividers</SectionTitle>
        <VariantRow label="Weights">
          <div className="w-full space-y-4">
            <Text size="sm" muted>Light</Text>
            <Divider weight="sm" />
            <Text size="sm" muted>Medium</Text>
            <Divider weight="md" />
            <Text size="sm" muted>Heavy</Text>
            <Divider weight="lg" />
          </div>
        </VariantRow>
      </section>

      {/* Icons */}
      <section className="space-y-6">
        <SectionTitle>Icons</SectionTitle>
        <VariantRow label="Discipline icons">
          <Icon icon={Zap} size={20} />
          <Icon icon={Palette} size={20} />
          <Icon icon={Terminal} size={20} />
        </VariantRow>
        <VariantRow label="Sizes">
          <Icon icon={Zap} size={14} />
          <Icon icon={Zap} size={18} />
          <Icon icon={Zap} size={24} />
          <Icon icon={Zap} size={32} />
        </VariantRow>
        <VariantRow label="Social">
          <Icon icon={CodeXml} size={20} />
          <Icon icon={Globe} size={20} />
          <Icon icon={Mail} size={20} />
        </VariantRow>
      </section>

      {/* Stack */}
      <section className="space-y-6">
        <SectionTitle>Stack (Layout)</SectionTitle>
        <VariantRow label="Direction">
          <Stack direction="col" gap="sm" className="w-full">
            <div className="h-10 bg-accent-soft border-2 border-accent" />
            <div className="h-10 bg-accent-soft border-2 border-accent" />
            <div className="h-10 bg-accent-soft border-2 border-accent" />
          </Stack>
        </VariantRow>
        <VariantRow label="Horizontal">
          <Stack direction="row" gap="sm">
            <div className="w-20 h-20 bg-accent-soft border-2 border-accent" />
            <div className="w-20 h-20 bg-accent-soft border-2 border-accent" />
            <div className="w-20 h-20 bg-accent-soft border-2 border-accent" />
          </Stack>
        </VariantRow>
      </section>

      <Divider weight="lg" />
      <footer className="text-center py-8">
        <Text size="sm" muted>Built with the design system · Each token, primitive, and mode documented above.</Text>
      </footer>
    </div>
    </PageReveal>
  );
}
