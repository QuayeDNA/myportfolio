import type { RefObject } from "react";
import "./home.css";

interface HomePageProps {
  introDone: boolean;
  mainRef: RefObject<HTMLElement | null>;
}

export function HomePage({ introDone, mainRef }: HomePageProps) {
  return (
    <main
      className="home"
      ref={mainRef}
      tabIndex={-1}
      inert={!introDone}
      aria-label="Home page"
    >
      <header className="home__header" data-nav-slot>
        <span className="home__slot-label">Navigation placeholder</span>
      </header>

      <div className="home__body">
        <h1 className="home__title">Home page placeholder</h1>
        <p className="home__note">
          Dummy content for the reveal. Navigation design comes next.
        </p>
        <a className="home__lab" href="?motion=reveal">
          Motion lab
        </a>
      </div>
    </main>
  );
}
