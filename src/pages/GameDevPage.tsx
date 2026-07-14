import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { ComingSoon } from "../components/ComingSoon";

export function GameDevPage() {
  usePageMeta("Game Dev");

  return (
    <PageReveal title="GAME DEV">
      <ComingSoon mode="game-dev" label="Game Dev" />
    </PageReveal>
  );
}
