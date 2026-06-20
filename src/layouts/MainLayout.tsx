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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-accent focus:text-paper focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Skip to content
      </a>
      <div aria-label="Masthead">
        <Masthead />
      </div>

      <section aria-label="Ticker">
        <Ticker />
      </section>

      <main id="main-content" className="page flex-1 w-full shadow-ambient shadow-edge">
        <div className="min-h-full">{children}</div>
      </main>

      <div aria-label="Footer" className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
