import { usePageMeta } from "../lib/usePageMeta";
import { DisciplinePortfolio } from "../components/DisciplinePortfolio";
import { PageReveal } from "../components/ui/PageReveal";

export function GameDevPage() {
  usePageMeta("Game Dev");

  return (
    <PageReveal title="GAME DEV">
      <DisciplinePortfolio mode="game-dev" />
    </PageReveal>
  );
}
