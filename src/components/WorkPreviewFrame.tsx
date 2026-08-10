import { useState } from "react";
import { useElementWidth } from "../hooks/useElementWidth";
import { useIsMobileViewport } from "../hooks/useIsMobileViewport";
import type { Project } from "../types";

/**
 * The "viewport" a live-site snapshot is rendered at, before being
 * scaled down to fit the container. Two sizes: a desktop fold and a
 * real phone frame — small screens get the phone snapshot instead of a
 * desktop page shrunk past legibility.
 */
const SNAPSHOTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
} as const;

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

interface WorkPreviewFrameProps {
  project: Project;
  /** Applied to the outer frame — pass "playable" for game-dev sections per the mode rider. */
  className?: string;
}

/**
 * A static, non-scrollable "fold" view of a project's landing page —
 * not a fully interactive website-within-a-website. When a live site
 * exists, an overlay link covering the whole frame is the one click
 * target that opens it; the iframe underneath is made non-interactive
 * with `inert` (the hard browser-level kill-switch, plus pointer-events
 * for older engines), so it can't be scrolled, clicked into, or focused.
 *
 * Preference order:
 *   1. project.previewImage — a real screenshot, if one exists. This is
 *      the reliable path: no iframe embedding issues, loads instantly.
 *   2. project.liveUrl — rendered as a scaled-down iframe that is inert
 *      to input. Some sites block framing via X-Frame-Options/CSP, in
 *      which case this renders blank — the main reason to prefer
 *      previewImage when you have it.
 *   3. Neither — falls back to a plain "no preview available" state.
 */
export function WorkPreviewFrame({ project, className }: WorkPreviewFrameProps) {
  const { ref, width } = useElementWidth<HTMLDivElement>();
  const [imageFailed, setImageFailed] = useState(false);
  const isMobile = useIsMobileViewport();

  const snapshot = isMobile ? SNAPSHOTS.mobile : SNAPSHOTS.desktop;
  const scale = width > 0 ? width / snapshot.width : 0;
  const hasLive = Boolean(project.liveUrl);
  const hasImage = Boolean(project.previewImage) && !imageFailed;
  const mode = hasImage ? "image" : hasLive ? "live" : "none";

  const barLabel =
    mode === "live" && project.liveUrl
      ? hostnameOf(project.liveUrl)
      : mode === "image"
        ? project.title
        : "No preview available";

  const barStatus = mode === "live" ? "Live snapshot" : mode === "image" ? "Preview" : "Unavailable";

  return (
    <div
      ref={ref}
      className={["preview-frame", className].filter(Boolean).join(" ")}
      data-interactive={hasLive}
      data-mobile={isMobile}
    >
      <div className="preview-frame-bar">
        <span className="preview-frame-bar-label">{barLabel}</span>
        <span className="preview-frame-bar-status tag">{barStatus}</span>
      </div>

      <div className="preview-frame-viewport">
        {mode === "image" && project.previewImage && (
          <img
            src={project.previewImage}
            alt=""
            aria-hidden="true"
            className="preview-frame-image"
            onError={() => setImageFailed(true)}
          />
        )}

        {mode === "live" && width > 0 && (
          <div
            className="preview-frame-scaled"
            inert={true}
            style={{
              width: snapshot.width,
              height: snapshot.height,
              transform: `scale(${scale})`,
            }}
          >
            <iframe
              src={project.liveUrl}
              width={snapshot.width}
              height={snapshot.height}
              tabIndex={-1}
              aria-hidden="true"
              scrolling="no"
              loading="lazy"
              title=""
            />
          </div>
        )}

        {mode === "none" && (
          <div className="preview-frame-empty">
            <p className="preview-frame-empty-title">{project.title}</p>
            <p className="preview-frame-empty-body">No preview available.</p>
          </div>
        )}
      </div>

      {hasLive && project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="preview-frame-overlay"
          aria-label={`Open the live site for ${project.title}`}
        />
      )}
    </div>
  );
}
