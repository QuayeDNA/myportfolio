import { useRef, useState } from "react";
import { LogoReveal } from "@/components/brand/LogoReveal";
import { HomePage } from "@/pages/HomePage";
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
      <HomePage introDone={introDone} mainRef={mainRef} />
      {!introDone ? (
        <LogoReveal onComplete={finishIntro} windowTarget={mainRef} />
      ) : null}
    </>
  );
}

export default App;
