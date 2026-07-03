import { usePageMeta } from "../lib/usePageMeta";
import { DisciplinePortfolio } from "../components/DisciplinePortfolio";
import { PageReveal } from "../components/ui/PageReveal";

export function SoftwareDevPage() {
  usePageMeta("Software Dev");

  return (
    <PageReveal title="SOFTWARE DEV">
      <DisciplinePortfolio mode="software-dev" />
    </PageReveal>
  );
}
