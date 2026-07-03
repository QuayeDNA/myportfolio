import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
import { LandingMonolith } from "../components/landing/LandingMonolith";

export const ProfilePage = () => {
  usePageMeta("Home");

  return (
    <PageReveal title="DNA-STUDIOS">
      <LandingMonolith />
    </PageReveal>
  );
};
