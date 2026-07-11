import { usePageMeta } from "../lib/usePageMeta";
import { useMode, type Mode } from "../contexts/ModeContext";
import { useTheme } from "../contexts/ThemeContext";
import { Button, Heading, Text } from "../components/ui";
import { PageReveal } from "../components/ui/PageReveal";

const modes: { value: Mode; label: string }[] = [
  { value: "game-dev", label: "Game Dev" },
  { value: "graphic-design", label: "Graphic Design" },
  { value: "software-dev", label: "Software Dev" },
];

export function DesignSystemPage() {
  usePageMeta("Design System");
  const { mode, setMode } = useMode();
  const { theme, setTheme } = useTheme();

  return (
    <PageReveal title="DESIGN SYSTEM">
    <div className="max-w-[900px] mx-auto py-16 px-4 space-y-16">
      <section className="space-y-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <Heading level={1}>Design System</Heading>
            <Text muted className="mt-2">Brutalist primitives &middot; Type + space as structure</Text>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="flex gap-2">
              {modes.map((m) => (
                <Button
                  key={m.value}
                  variant={mode === m.value ? "primary" : "default"}
                  onClick={() => setMode(m.value)}
                >
                  {m.label}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                variant={theme === "dark" ? "primary" : "default"}
                onClick={() => setTheme("dark")}
              >
                Dark
              </Button>
              <Button
                variant={theme === "light" ? "primary" : "default"}
                onClick={() => setTheme("light")}
              >
                Light
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Typography</Heading>
        <div className="border-t-[3px] border-text pt-6 space-y-6">
          <div>
            <Text size="sm" mono muted>Hero / Page title</Text>
            <p className="font-display text-[clamp(2.5rem,8vw,5.5rem)] font-light text-text leading-tight">
              Archivo 300 to 800
            </p>
          </div>
          <div>
            <Text size="sm" mono muted>Ledger row title</Text>
            <p className="font-display text-[clamp(1.6rem,5vw,3.2rem)] text-text leading-tight">
              Archivo 400 to 800
            </p>
          </div>
          <div>
            <Text size="sm" mono muted>Subhead</Text>
            <p className="font-display text-[clamp(1.1rem,2vw,1.5rem)] text-text leading-tight">
              Archivo 400 to 700
            </p>
          </div>
          <div>
            <Text size="sm" mono muted>Body copy</Text>
            <p className="text-text text-base">
              Archivo at 1rem, weight 400. No hover interaction — this is readable content, not a control.
            </p>
          </div>
          <div>
            <Text size="sm" mono muted>Mono label / Index</Text>
            <p className="font-mono text-[0.85rem] uppercase tracking-[0.1em] text-text">
              IBM Plex Mono — 0.7&ndash;0.85rem, uppercase, wide tracking
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Color</Heading>
        <div className="border-t-[3px] border-text pt-6 space-y-4">
          <div className="flex gap-6 flex-wrap">
            <div>
              <div className="w-16 h-16 bg-ground border border-text" />
              <Text size="sm" mono className="mt-1">--ground</Text>
            </div>
            <div>
              <div className="w-16 h-16 bg-text" />
              <Text size="sm" mono className="mt-1">--text</Text>
            </div>
            <div>
              <div className="w-16 h-16 bg-accent" />
              <Text size="sm" mono className="mt-1">--accent</Text>
            </div>
          </div>
          <Text size="sm" muted mono>Accent changes per mode: game-dev #4f9c66 &middot; graphic-design #cf8a44 &middot; software-dev #5a8dbc</Text>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Primitives</Heading>
        <div className="border-t-[3px] border-text pt-6 space-y-8">
          <div>
            <Text size="sm" mono muted className="mb-3">Button &mdash; default (`.btn`) and primary (`.btn-primary`)</Text>
            <div className="flex gap-3 items-center">
              <Button variant="default">Default</Button>
              <Button variant="primary">Primary</Button>
            </div>
          </div>

          <div>
            <Text size="sm" mono muted className="mb-3">Tag (bracket-style)</Text>
            <div className="flex gap-3 items-center">
              <span className="tag">React</span>
              <span className="tag">TypeScript</span>
              <span className="tag">Godot</span>
            </div>
          </div>

          <div>
            <Text size="sm" mono muted className="mb-3">Alert</Text>
            <div className="alert">
              <span className="alert-label">INFO</span>
              <span className="alert-message">This is a system alert using the rule device.</span>
            </div>
          </div>

          <div>
            <Text size="sm" mono muted className="mb-3">Loading</Text>
            <div className="loading">Loading</div>
          </div>

          <div>
            <Text size="sm" mono muted className="mb-3">Empty state</Text>
            <div className="empty-state">
              <p className="empty-state-title">Nothing here yet.</p>
              <p className="empty-state-body">Content will appear once it exists.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t-[3px] border-text pt-6 text-center">
        <Text size="sm" muted>See <Text mono as="span">DESIGN.md</Text> for full spec.</Text>
      </div>
    </div>
    </PageReveal>
  );
}
