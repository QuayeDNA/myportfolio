import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";

export const NotFoundPage = () => {
  usePageMeta("404");

  return (
    <PageReveal title="404">
      <div className="text-center py-20">
        <p className="text-text opacity-60 mb-6 font-mono text-sm uppercase tracking-widest">Page not found</p>
        <Link to="/" className="font-mono text-sm uppercase tracking-wider text-accent hover:underline">
          Go home
        </Link>
      </div>
    </PageReveal>
  );
};
