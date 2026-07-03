import { usePageMeta } from "../lib/usePageMeta";
import { DisciplinePortfolio } from "../components/DisciplinePortfolio";
import { PageReveal } from "../components/ui/PageReveal";

export function GraphicDesignPage() {
  usePageMeta("Graphic Design");

  return (
    <PageReveal title="GRAPHIC DESIGN">
      <DisciplinePortfolio mode="graphic-design" />
    </PageReveal>
  );
}
