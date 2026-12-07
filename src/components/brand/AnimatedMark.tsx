import { useId } from "react";
import {
  MARK_GROUP_TRANSFORM,
  MARK_PATH,
  MARK_PATH_TRANSFORM,
  MARK_SQUARE,
  MARK_STROKES,
  MARK_VIEWBOX,
} from "./monogramPaths";
import { MOTION } from "@/tokens/motion";

interface AnimatedMarkProps {
  className?: string;
  beads?: boolean;
}

export function AnimatedMark({ className, beads = false }: AnimatedMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const maskId = `weight-${uid}`;

  return (
    <svg
      className={className}
      data-mark-svg
      viewBox={MARK_VIEWBOX}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x={20}
          y={280}
          width={350}
          height={200}
        >
          <g
            transform={MARK_PATH_TRANSFORM}
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {MARK_STROKES.map((stroke, index) => (
              <path
                key={`stroke-${index}`}
                data-skeleton={index}
                d={stroke}
                strokeWidth={MOTION.weight.hairline}
              />
            ))}
            {beads
              ? MARK_STROKES.map((stroke, index) => (
                  <path
                    key={`bead-${index}`}
                    data-bead={index}
                    d={stroke}
                    strokeWidth={MOTION.weight.bead}
                  />
                ))
              : null}
          </g>
        </mask>
      </defs>
      <g transform={MARK_GROUP_TRANSFORM}>
        <g mask={`url(#${maskId})`}>
          <path
            d={MARK_PATH}
            transform={MARK_PATH_TRANSFORM}
            fill="currentColor"
          />
        </g>
        <rect
          data-square
          {...MARK_SQUARE}
          fill="var(--brand, #0865f5)"
          opacity={0}
        />
        <rect
          data-ping
          {...MARK_SQUARE}
          fill="none"
          stroke="var(--brand, #0865f5)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          opacity={0}
        />
      </g>
    </svg>
  );
}
