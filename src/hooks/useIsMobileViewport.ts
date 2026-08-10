import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 640px)";

/**
 * Tracks whether the viewport is at/under the mobile breakpoint, so
 * WorkPreviewFrame can render an actual mobile-sized snapshot instead
 * of just scaling the desktop one down until it's illegible.
 */
export function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
  );

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}