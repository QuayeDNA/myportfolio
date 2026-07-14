import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { ComingSoon } from "../components/ComingSoon";

export function SoftwareDevPage() {
  usePageMeta("Software Dev");

  return (
    <PageReveal title="SOFTWARE DEV">
      <ComingSoon mode="software-dev" label="Software Dev" />
    </PageReveal>
  );
}
