import type { ReactNode } from "react";
import { Footer } from "../components/layout/Footer";
import { Masthead } from "../components/layout/Masthead";
import { Ticker } from "../components/layout/Ticker";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <section aria-label="Masthead">
        <Masthead />
      </section>

      <section aria-label="Ticker">
        <Ticker />
      </section>

      <main id="main-content" className="section-rule-bottom page min-h-[50vh]">
        {children}
      </main>

      <section aria-label="Footer">
        <Footer />
      </section>
    </div>
  );
}
