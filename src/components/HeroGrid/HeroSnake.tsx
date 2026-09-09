import { useEffect, useRef, useState } from "react";
import { SnakeGrid } from "./SnakeGrid";
import "../../tokens/snake.css"; // adjust path to wherever tokens/ actually lives in your project

interface HeroSnakeProps {
  name: string;
  headline: string;
  portraitUrl?: string;
  reelUrl?: string;
}

type ExcludeRect = { left: number; top: number; right: number; bottom: number };

/**
 * Full-height hero: a full-bleed SnakeGrid with the name/headline
 * block's own measured footprint carved out of it as a permanent
 * wall, so the grid becomes an L-shape rather than either running
 * under the text or being awkwardly split into two regions.
 *
 * The exclusion rectangle is measured from the actual text
 * element (not guessed/hardcoded), so it stays correct if the name
 * is longer, the font hasn't loaded yet, or the viewport resizes.
 */
export function HeroSnake({ name, headline, portraitUrl, reelUrl }: HeroSnakeProps) {
  const gridSlotRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [excludeRect, setExcludeRect] = useState<ExcludeRect | null>(null);

  useEffect(() => {
    const gridEl = gridSlotRef.current;
    const textEl = textRef.current;
    if (!gridEl || !textEl) return;

    function measure() {
      const gridBox = gridEl!.getBoundingClientRect();
      const textBox = textEl!.getBoundingClientRect();
      // A little breathing room around the text so the grid doesn't
      // butt right up against the letters.
      const padding = 16;
      // Rounded to whole pixels, and only committed if it actually
      // changed meaningfully — ResizeObserver can fire with sub-pixel
      // jitter between calls even when nothing visually moved, and
      // every new excludeRect object retriggers SnakeGrid's wall
      // rebuild (i.e. a full game reset). Rounding + this comparison
      // stops that from happening on noise alone.
      const next: ExcludeRect = {
        left: Math.round(textBox.left - gridBox.left - padding),
        top: Math.round(textBox.top - gridBox.top - padding),
        right: Math.round(textBox.right - gridBox.left + padding),
        bottom: Math.round(textBox.bottom - gridBox.top + padding),
      };
      setExcludeRect((prev) =>
        prev &&
        prev.left === next.left &&
        prev.top === next.top &&
        prev.right === next.right &&
        prev.bottom === next.bottom
          ? prev
          : next
      );
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(gridEl);
    ro.observe(textEl);
    window.addEventListener("resize", measure);

    // Web fonts loading late can reflow text and change its footprint.
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [name, headline]);

  return (
    <div className="hero-snake-wrapper">
      <div ref={gridSlotRef} className="hero-snake-grid-slot">
        <SnakeGrid excludeRect={excludeRect} />
      </div>

      <div ref={textRef} className="hero-snake-text">
        <h1 className="hero-snake-name">{name}</h1>
        <p className="hero-snake-headline">{headline}</p>

        {/* Optional reel or portrait — if reelUrl exists show placeholder,
            else portrait. Both stay duotone via mix-blend-mode, no new tokens. */}
        {reelUrl ? (
          <div className="hero-portrait mt-[var(--space-md)]" aria-label="Showreel placeholder">
            <div className="hero-portrait-img flex items-center justify-center font-mono text-[0.7rem] opacity-[var(--muted-opacity)] border border-text">
              Showreel — {reelUrl}
            </div>
          </div>
        ) : portraitUrl ? (
          <div className="hero-portrait mt-[var(--space-md)]" aria-hidden="true">
            <img src={portraitUrl} alt="" className="hero-portrait-img" />
          </div>
        ) : null}
      </div>
    </div>
  );
}