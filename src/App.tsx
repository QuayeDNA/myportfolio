import { useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { LogoReveal } from "@/components/brand/LogoReveal";
import { MotionLabPage } from "@/pages/MotionLabPage";
import { hasSeenIntro, markIntroSeen } from "@/lib/introGate";

function App() {
  const params = new URLSearchParams(window.location.search);
  if (params.has("motion")) return <MotionLabPage />;
  return <Home />;
}

function Home() {
  const [introDone, setIntroDone] = useState<boolean>(() => hasSeenIntro());
  const mainRef = useRef<HTMLElement>(null);

  const finishIntro = () => {
    markIntroSeen();
    setIntroDone(true);
    requestAnimationFrame(() => mainRef.current?.focus());
  };

  return (
    <>
      <main className="placeholder" ref={mainRef} tabIndex={-1} inert={!introDone}>
        <Wordmark />
        <p className="placeholder__note">Site redesign in progress</p>
        <a className="placeholder__lab" href="?motion=reveal">
          Motion lab
        </a>
      </main>
      {!introDone ? (
        <LogoReveal onComplete={finishIntro} windowTarget={mainRef} />
      ) : null}
    </>
  );
}

export default App;
