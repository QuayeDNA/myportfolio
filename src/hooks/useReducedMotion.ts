import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function initial(force: boolean): boolean {
  if (force) return true;
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

export function useReducedMotion(force = false): boolean {
  const [reduced, setReduced] = useState(() => initial(force));

  useEffect(() => {
    if (force) {
      setReduced(true);
      return;
    }
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia(QUERY);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [force]);

  return force || reduced;
}
