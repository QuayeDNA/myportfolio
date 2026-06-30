import { DisciplinePortfolio } from "../components/DisciplinePortfolio";
import { PageReveal } from "../components/ui/PageReveal";

export function SoftwareDevPage() {
  return (
    <PageReveal title="SOFTWARE DEV">
      <DisciplinePortfolio mode="software-dev" />
    </PageReveal>
  );
}
