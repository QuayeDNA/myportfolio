import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TextReveal } from "./TextReveal";

interface PageRevealProps {
  title: string;
  children: React.ReactNode;
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduce;
}

export function PageReveal({ title, children }: PageRevealProps) {
  const [showContent, setShowContent] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleRevealComplete = useCallback(() => {
    setTimeout(() => setShowContent(true), 600);
  }, []);

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <div className="relative min-h-dvh">
      <AnimatePresence>
        {!showContent && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-50"
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            {/* Full-screen background cover */}
            <div className="absolute inset-0 bg-[var(--color-ground)]" />

            {/* Centered text layer */}
            <div className="absolute inset-0 flex items-center justify-center">
              <TextReveal
                text={title}
                className="text-[clamp(2rem,10vw,12rem)] leading-[0.8] font-display font-black text-text uppercase tracking-tight"
                onRevealComplete={handleRevealComplete}
              />
            </div>

            {/* Emergence sheet — clips bottom portion so text emerging from below appears out of "nothing" */}
            <div className="absolute inset-0 bg-[var(--color-ground)]" style={{ clipPath: "inset(55% 0 0 0)" }} />
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </div>
  );
}
