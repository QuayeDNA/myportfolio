import { useRef, useState } from "react";
import { LogoReveal } from "@/components/brand/LogoReveal";
import { HomePage } from "@/pages/HomePage";
import { hasSeenIntro, markIntroSeen } from "@/lib/introGate";

export function HomeRoute() {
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
