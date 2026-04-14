import type { ReactNode } from "react";
import { Footer } from "../components/layout/Footer";
import { Masthead } from "../components/layout/Masthead";
import { Ticker } from "../components/layout/Ticker";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header aria-label="Masthead">
        <Masthead />
      </header>

      <section aria-label="Ticker">
        <Ticker />
      </section>

      <main id="main-content" className="page flex-1 w-full">
        <div className="min-h-full">{children}</div>
      </main>

      <footer aria-label="Footer" className="mt-auto">
        <Footer />
      </footer>
    </div>
  );
}
