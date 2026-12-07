import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import "./TextReveal.css";

interface TextRevealProps {
  text: string;
  className?: string;
  staggerDelay?: number;
  onRevealComplete?: () => void;
}

export function TextReveal({
  text,
  className = "",
  staggerDelay = 0.04,
  onRevealComplete,
}: TextRevealProps) {
  const chars = text.split("").map((char) => (char === " " ? "\u00A0" : char));

  return (
    <motion.div
      className={cn("text-reveal", className)}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="text-reveal-char"
          onAnimationComplete={i === chars.length - 1 ? onRevealComplete : undefined}
          variants={{
            hidden: { y: "120%" },
            visible: {
              y: 0,
              transition: {
                type: "spring",
                stiffness: 100,
                damping: 22,
                mass: 0.6,
              },
            },
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}
