import { useRef, useState, useEffect } from "react";
import "./ComingSoonHero.css";

interface ComingSoonHeroProps {
  atmosphereText?: string;
  durationSeconds?: number;
}

export function ComingSoonHero({
  atmosphereText = "COMING SOON",
  durationSeconds = 30,
}: ComingSoonHeroProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const [repeats, setRepeats] = useState(12);

  useEffect(() => {
    const measure = () => {
      if (!lineRef.current) return;
      const lineH = lineRef.current.offsetHeight;
      if (lineH === 0) return;
      const vh = window.innerHeight;
      const needed = Math.ceil((vh / lineH) * 1.3) + 2;
      setRepeats(Math.max(6, needed));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const block = Array.from({ length: repeats }, () => atmosphereText).join("\n");

  return (
    <section className="csh-root">
      <div className="csh-atmosphere" aria-hidden="true">
        <div
          ref={lineRef}
          className="csh-measure text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl 2xl:text-[14rem]"
        >
          {atmosphereText}
        </div>
        <div className="csh-track" style={{ "--csh-duration": `${durationSeconds}s` } as React.CSSProperties}>
          <div className="csh-block">{block}</div>
          <div className="csh-block">{block}</div>
        </div>
      </div>

      <div className="csh-fade csh-fade--top" aria-hidden="true" />
      <div className="csh-fade csh-fade--bottom" aria-hidden="true" />
    </section>
  );
}
