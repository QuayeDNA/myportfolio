import type { RefObject } from "react";
import { MeshingGears } from "@/components/art/MeshingGears";
import { Monogram } from "@/components/brand/Monogram";
import "./home.css";

interface HomePageProps {
  introDone: boolean;
  mainRef: RefObject<HTMLElement | null>;
}

export function HomePage({ introDone, mainRef }: HomePageProps) {
  return (
    <div className="page uc">
      <main
        id="main-content"
        className="uc__main"
        ref={mainRef}
        tabIndex={-1}
        inert={!introDone}
        aria-label="Site under construction"
      >
        <div className="uc__stage">
          <MeshingGears className="uc__gears" />
          <h1 className="uc__title">Site currently under construction</h1>
          <a
            className="uc__subtext"
            href="https://dna-cv-portfolio.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            See my portfolio page here
          </a>
        </div>
        <Monogram className="uc__monogram" />
      </main>
    </div>
  );
}
