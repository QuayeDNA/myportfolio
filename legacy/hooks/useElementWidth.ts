import { useEffect, useRef, useState } from "react";

/**
 * Tracks the rendered width of an element via ResizeObserver.
 * Used by WorkPreviewFrame to compute how much to scale a fixed-size
 * "desktop viewport" snapshot down to fit its actual container width.
 */
export function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    setWidth(el.getBoundingClientRect().width);

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return { ref, width };
}