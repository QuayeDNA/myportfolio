import {
  MARK_GROUP_TRANSFORM,
  MARK_PATH,
  MARK_PATH_TRANSFORM,
  MARK_SQUARE,
  MARK_VIEWBOX,
} from "./monogramPaths";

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
      <g transform={MARK_GROUP_TRANSFORM}>
        <path
          d={MARK_PATH}
          transform={MARK_PATH_TRANSFORM}
          fill="currentColor"
        />
        {square ? <rect {...MARK_SQUARE} fill="var(--brand, #0865F5)" /> : null}
      </g>
    </svg>
  );
}
