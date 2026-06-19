import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { SectionHeader } from "../components/layout/SectionHeader";

export function NotFoundPage() {
  usePageMeta({ title: "Page Not Found", description: "The page you are looking for does not exist or has been moved." });
  const reveal = useReveal<HTMLElement>();

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 404" title="Page Not Found" right="ERROR" />

      <section
        ref={reveal.ref}
        className={`reveal ${reveal.isVisible ? "visible" : ""} border-b-2 border-ink`}
      >
        <div className="flex flex-col items-center justify-center border-b-2 border-ink px-8 py-20 text-center">
          <span className="font-display text-[clamp(80px,20vw,180px)] font-black leading-none text-ink/[0.06] select-none pointer-events-none">
            404
          </span>
          <h2 className="font-display text-3xl font-black leading-tight text-ink mt-[-1em]">
            This page has gone missing
          </h2>
          <p className="mt-4 max-w-md font-body text-base leading-relaxed text-ink-muted">
            The page you&rsquo;re looking for doesn&rsquo;t exist, has been moved,
            or is still being built.
          </p>
          <div className="mt-4 h-px w-16 bg-ink/30" aria-hidden="true" />
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ink-faint">
            Check the navigation above, or return home.
          </p>
          <Link
            to="/"
            className="btn-primary mt-8 px-8 py-3 text-xs"
          >
            Go Home →
          </Link>
        </div>
      </section>
    </div>
  );
}
