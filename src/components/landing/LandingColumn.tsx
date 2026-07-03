import { Link } from "react-router-dom";
import { profile } from "../../data/content";
import type { ModePortal } from "../../data/content";

const modeLabels: Record<string, string> = {
  "game-dev": "Game Dev",
  "graphic-design": "Graphic Design",
  "software-dev": "Software Dev",
};

function plainText(): string {
  if (!profile.bio || !Array.isArray(profile.bio)) return "";
  return profile.bio
    .filter((b) => b._type === "block")
    .flatMap((b) =>
      b.children?.map((c) => c.text ?? "") ?? []
    )
    .join("\n\n");
}

export function LandingColumn() {
  const portals: ModePortal[] = profile.modePortals ?? [];
  const bioText = plainText();

  return (
    <div className="min-h-[calc(100dvh-5rem)] flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-10 md:px-16 lg:px-24 max-w-5xl">
        <div className="border-t-4 border-text pt-6 w-16 mb-6" />
        <h1 className="font-display font-black leading-[0.9] tracking-tighter text-text select-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          {profile.name}
        </h1>
        {profile.headline && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mt-4">
            {profile.headline}
          </p>
        )}
        {bioText && (
          <div className="mt-6 max-w-xl text-pretty leading-relaxed text-text-muted [&>p]:mb-4 [&>p:last-child]:mb-0 font-light text-sm">
            {bioText.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border mt-12">
        {portals.map((portal, i) => {
          const modeInfo = modeLabels[portal.mode] ?? portal.mode;
          const linkTo = `/${portal.mode}`;
          return (
            <Link
              key={portal.mode}
              to={linkTo}
              className="group flex items-center justify-between px-10 md:px-16 lg:px-24 py-6 border-b border-border transition-colors duration-200 hover:bg-[var(--color-surface-elevated)]"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="font-display font-bold text-lg text-text group-hover:text-accent transition-colors duration-200">
                    {portal.portalTitle}
                  </span>
                  <span className="hidden sm:inline text-text-muted text-sm ml-3 font-mono text-xs uppercase tracking-wider">
                    {modeInfo}
                  </span>
                </div>
              </div>
              <span className="text-text-muted text-xl group-hover:text-accent group-hover:translate-x-1 transition-all duration-200">
                &rarr;
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
