import { useLocation } from "react-router-dom";

export function RoutePlaceholder() {
  const location = useLocation();

  return (
    <div className="page px-6 py-16">
      <div className="border-2 border-ink bg-paper p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          Route placeholder
        </p>
        <h1 className="font-display text-3xl font-black text-ink mt-4">
          {location.pathname === "/" ? "Home" : location.pathname}
        </h1>
        <p className="mt-4 max-w-2xl font-body text-base leading-7 text-ink-muted">
          This route is temporarily using a dummy page while the old page implementations are commented out.
        </p>
      </div>
    </div>
  );
}
