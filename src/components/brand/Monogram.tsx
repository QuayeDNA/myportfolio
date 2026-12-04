import { MARK_PATHS, MARK_SQUARE, MARK_VIEWBOX } from "./monogramPaths";

interface MonogramProps {
  className?: string;
  square?: boolean;
}

export function Monogram({ className, square = true }: MonogramProps) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={MARK_PATHS.m1} fill="currentColor" />
      <path d={MARK_PATHS.m2} fill="currentColor" />
      <path d={MARK_PATHS.m3} fill="currentColor" />
      {square ? <rect {...MARK_SQUARE} fill="var(--brand, #0865F5)" /> : null}
    </svg>
  );
}
