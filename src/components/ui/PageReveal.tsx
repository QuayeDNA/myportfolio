import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TextReveal } from "./TextReveal";

interface PageRevealProps {
  title: string;
  children: React.ReactNode;
}

export function PageReveal({ title, children }: PageRevealProps) {
  const [showContent, setShowContent] = useState(false);

  const handleRevealComplete = useCallback(() => {
    setTimeout(() => setShowContent(true), 600);
  }, []);

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {!showContent && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--color-ground)]"
            style={{ clipPath: "inset(0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <TextReveal
              text={title}
              className="text-[clamp(2rem,10vw,12rem)] leading-[0.8] font-display font-black text-text uppercase tracking-tight"
              onRevealComplete={handleRevealComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </div>
  );
}
