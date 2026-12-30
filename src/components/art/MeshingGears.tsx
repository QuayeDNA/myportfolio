import { useEffect, useRef } from "react";
import "./meshing-gears.css";

interface MeshingGearsProps {
  className?: string;
}

export function MeshingGears({ className }: MeshingGearsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let pageVisible = !document.hidden;
    let onScreen = true;

    const sync = () => {
      root.toggleAttribute("data-paused", !pageVisible || !onScreen);
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      sync();
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            const entry = entries[entries.length - 1];
            onScreen = entry ? entry.isIntersecting : true;
            sync();
          });

    observer?.observe(root);
    document.addEventListener("visibilitychange", onVisibility);
    sync();

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={className ? `meshing-gears ${className}` : "meshing-gears"}
      aria-hidden="true"
    >
      <span className="meshing-gears__gear meshing-gears__gear--big">
        <span className="meshing-gears__shape" />
      </span>
      <span className="meshing-gears__gear meshing-gears__gear--small">
        <span className="meshing-gears__shape" />
      </span>
    </div>
  );
}
