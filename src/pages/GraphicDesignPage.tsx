import { DisciplinePortfolio } from "../components/DisciplinePortfolio";
import { PageReveal } from "../components/ui/PageReveal";

export function GraphicDesignPage() {
  return (
    <PageReveal title="GRAPHIC DESIGN">
      <DisciplinePortfolio mode="graphic-design" />
    </PageReveal>
  );
}
