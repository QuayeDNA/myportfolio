import type { RefObject } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./home.css";

interface HomePageProps {
  introDone: boolean;
  mainRef: RefObject<HTMLElement | null>;
}

export function HomePage({ introDone, mainRef }: HomePageProps) {
  return (
    <div className="page">
      <SiteHeader />
      <main
        id="main-content"
        className="page__main"
        ref={mainRef}
        tabIndex={-1}
        inert={!introDone}
        aria-label="Home page"
      >
        <div className="home__body">
          <h1 className="home__title">Home page placeholder</h1>
          <p className="home__note">
            Dummy content for the reveal. Hero design comes next.
          </p>
          <a className="home__lab" href="?motion=reveal">
            Motion lab
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
