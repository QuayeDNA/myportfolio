import { usePageMeta } from "../lib/usePageMeta";
import { PageReveal } from "../components/ui/PageReveal";
// import { LandingMonolith } from "../components/landing/LandingMonolith";
import BentoGrid from "@/components/landing/BentoGrid";
export const ProfilePage = () => {
  usePageMeta("Home");

  return (
    <PageReveal title="DNA-STUDIOS">
      {/*<LandingMonolith />*/}
      <BentoGrid />
    </PageReveal>
  );
};
