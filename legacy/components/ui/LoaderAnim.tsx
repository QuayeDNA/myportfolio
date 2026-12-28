import { motion } from "motion/react";

export function LoaderAnim() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ground)]">
      <motion.div
        className="flex gap-1"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.12 },
          },
        }}
      >
        {["D", "N", "A"].map((letter) => (
          <motion.span
            key={letter}
            className="font-display text-5xl font-black uppercase text-text"
            variants={{
              hidden: { y: 20, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 120,
                  damping: 14,
                  mass: 0.4,
                },
              },
            }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
