import { Link } from "react-router-dom";
import { profile } from "../../data/content";
import type { ModePortal } from "../../data/content";

const modeGlow: Record<string, { label: string; stop: string }> = {
  "game-dev": { label: "Game Dev", stop: "rgba(52,211,153,0.15)" },
  "graphic-design": { label: "Graphic Design", stop: "rgba(139,92,246,0.15)" },
  "software-dev": { label: "Software Dev", stop: "rgba(245,158,11,0.15)" },
};

function initialGlyph(name: string): string {
  return name?.charAt(0)?.toUpperCase() ?? "D";
}

export function LandingGrid() {
  const portals: ModePortal[] = profile.modePortals ?? [];
  const glyph = initialGlyph(profile.name);

  return (
    <div className="min-h-[calc(100dvh-5rem)] grid grid-cols-1 md:grid-cols-2 md:grid-rows-2">
      {/* Cell 1 — Giant watermark glyph */}
      <div className="relative md:col-span-1 md:row-span-1 bg-[var(--color-surface-elevated)] flex items-center justify-center overflow-hidden min-h-[30dvh] md:min-h-0">
        <span className="absolute inset-0 flex items-center justify-center font-display font-black text-[clamp(10rem,25vw,22rem)] text-text select-none opacity-[0.04] pointer-events-none leading-none">
          {glyph}
        </span>
        <div className="relative z-10 px-8 text-center md:text-left">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.25em] text-text-muted mb-2">Portfolio</p>
          <h1 className="font-display font-bold leading-[0.9] tracking-tighter text-text select-none"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}>
            {profile.name}
          </h1>
        </div>
      </div>

      {/* Cell 2 — Headline + signal dots */}
      <div className="md:col-span-1 md:row-span-1 flex flex-col justify-center px-8 py-6 min-h-[20dvh] md:min-h-0">
        {profile.headline && (
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted leading-relaxed max-w-sm">
            {profile.headline}
          </p>
        )}
        <div className="mt-4 flex gap-2">
          <span className="inline-block w-3 h-3 rounded-full bg-accent" />
          <span className="inline-block w-3 h-3 rounded-full bg-border-strong" />
          <span className="inline-block w-3 h-3 rounded-full bg-border" />
        </div>
      </div>

      {/* Cell 3 — first portal (featured) */}
      {portals[0] && (
        <PortalCell portal={portals[0]} glow={modeGlow[portals[0].mode]} />
      )}

      {/* Cell 4 — remaining portals stacked */}
      <div className="md:col-span-1 md:row-span-1 flex flex-col min-h-[30dvh] md:min-h-0">
        {portals.slice(1, 3).map((portal) => {
          const mg = modeGlow[portal.mode] ?? { label: portal.mode, stop: "transparent" };
          return (
            <Link
              key={portal.mode}
              to={`/${portal.mode}`}
              className="flex-1 flex flex-col justify-center px-8 py-4 border-t border-border transition-all duration-200 hover:bg-[var(--color-surface-elevated)] group relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at 50% 50%, ${mg.stop} 0%, transparent 70%)`,
                }}
              />
              <div className="relative z-10">
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-accent">
                  {mg.label}
                </span>
                <p className="font-display font-bold text-text mt-1 group-hover:translate-x-1 transition-transform duration-200">
                  {portal.portalTitle}
                </p>
                <span className="text-text-muted text-sm mt-1 block">
                  {portal.portalTagline}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function PortalCell({
  portal,
  glow,
}: {
  portal: ModePortal;
  glow?: { label: string; stop: string };
}) {
  return (
    <Link
      to={`/${portal.mode}`}
      className="md:col-span-1 md:row-span-1 relative bg-[var(--color-ground)] flex flex-col justify-center px-8 py-8 min-h-[25dvh] md:min-h-0 overflow-hidden group border-t border-border md:border-t-0 md:border-l border-border transition-all duration-300"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 80%, ${glow?.stop ?? "transparent"} 0%, transparent 70%)`,
        }}
      />
      <div className="relative z-10">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.25em] text-accent">
          {glow?.label ?? portal.mode}
        </span>
        <p className="font-display font-black text-3xl text-text mt-2 group-hover:translate-x-1 transition-transform duration-200">
          {portal.portalTitle}
        </p>
        <p className="text-text-muted text-sm mt-2 max-w-xs leading-relaxed">
          {portal.portalTagline}
        </p>
        <span className="inline-block mt-4 text-sm font-mono text-accent group-hover:translate-x-2 transition-transform duration-200">
          Enter &rarr;
        </span>
      </div>
    </Link>
  );
}
