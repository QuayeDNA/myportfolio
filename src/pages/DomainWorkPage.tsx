import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import type { Mode } from "../types";

export function DomainWorkPage({ mode }: { mode: Mode }) {
  usePageMeta(mode);
  return (
    <PageReveal title={mode}>
      <div>Domain: {mode}</div>
    </PageReveal>
  );
}
