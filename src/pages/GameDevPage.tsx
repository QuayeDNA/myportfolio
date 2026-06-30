import { DisciplinePortfolio } from "../components/DisciplinePortfolio";
import { PageReveal } from "../components/ui/PageReveal";

export function GameDevPage() {
  return (
    <PageReveal title="GAME DEV">
      <DisciplinePortfolio mode="game-dev" />
    </PageReveal>
  );
}
