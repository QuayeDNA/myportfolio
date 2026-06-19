import { useEffect, useState } from "react";

export function WordCarousel({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"visible" | "exit" | "enter">("visible");

  useEffect(() => {
    const visible = setTimeout(() => setPhase("exit"), 2200);
    return () => clearTimeout(visible);
  }, [index]);

  useEffect(() => {
    if (phase === "exit") {
      const swap = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("enter");
      }, 280);
      return () => clearTimeout(swap);
    }
    if (phase === "enter") {
      const show = setTimeout(() => setPhase("visible"), 50);
      return () => clearTimeout(show);
    }
  }, [phase, words.length]);

  const styles: Record<typeof phase, React.CSSProperties> = {
    visible: { transform: "translateY(0)", opacity: 1 },
    exit: { transform: "translateY(-110%)", opacity: 0 },
    enter: { transform: "translateY(110%)", opacity: 0 },
  };

  return (
    <span
      className="relative inline-block overflow-hidden"
      aria-label={words[index]}
      aria-live="polite"
    >
      <span className="invisible select-none" aria-hidden="true">
        {words.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
      <span
        className="absolute inset-0 flex items-center justify-start text-accent italic"
        style={{
          ...styles[phase],
          transition: "transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 280ms ease",
          willChange: "transform, opacity",
        }}
      >
        {words[index]}
      </span>
    </span>
  );
}
