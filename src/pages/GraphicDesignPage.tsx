import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { ComingSoon } from "../components/ComingSoon";

export function GraphicDesignPage() {
  usePageMeta("Graphic Design");

  return (
    <PageReveal title="GRAPHIC DESIGN">
      <ComingSoon mode="graphic-design" label="Graphic Design" />
    </PageReveal>
  );
}
