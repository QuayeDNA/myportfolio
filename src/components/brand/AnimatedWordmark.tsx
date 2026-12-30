import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { AnimatedMark } from "./AnimatedMark";
import "./logo-motion.css";

interface AnimatedWordmarkProps {
  className?: string;
  label?: string;
  markHeight?: string;
  beads?: boolean;
  markOnly?: boolean;
}

export function AnimatedWordmark({
  className,
  label = "DNA-Studios",
  markHeight,
  beads = false,
  markOnly = false,
}: AnimatedWordmarkProps) {
  const style = markHeight
    ? ({ "--wordmark-mark-height": markHeight } as CSSProperties)
    : undefined;
  const labelRef = useRef<HTMLSpanElement>(null);
  const chars = Array.from(label);

  useLayoutEffect(() => {
    const labelEl = labelRef.current;
    if (!labelEl) return;

    const fontSize = Number.parseFloat(getComputedStyle(labelEl).fontSize);
    if (!fontSize) return;

    labelEl
      .querySelectorAll<HTMLElement>("[data-char-inner]")
      .forEach((inner) => {
        const outer = inner.parentElement;
        if (!outer) return;
        const width = inner.getBoundingClientRect().width / fontSize;
        outer.style.width = `${width}em`;
      });
  }, [label]);

  return (
    <span
      className={["wordmark", "logo-motion", className].filter(Boolean).join(" ")}
      style={style}
    >
      <AnimatedMark className="wordmark__mark" beads={beads} />
      {markOnly ? null : (
        <>
          <span className="wordmark__divider" data-divider aria-hidden="true" />
          <span className="wordmark__label" ref={labelRef}>
            <span className="dna-sr-only">{label}</span>
            <span aria-hidden="true">
              {chars.map((ch, index) => (
                <span
                  className="wordmark__char"
                  data-char
                  key={`${ch}-${index}`}
                >
                  <span
                    className="wordmark__char-inner wordmark__char-inner--light"
                    data-char-light
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                  <span
                    className="wordmark__char-inner wordmark__char-inner--bold"
                    data-char-inner
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                </span>
              ))}
            </span>
          </span>
        </>
      )}
    </span>
  );
}
