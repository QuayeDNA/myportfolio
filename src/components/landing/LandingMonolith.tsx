import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { profile } from "../../data/content";
import type { ModePortal } from "../../data/content";
import { cn } from "../../lib/utils";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Badge } from "../ui/Badge";

const modeLabels: Record<string, { label: string }> = {
  "game-dev": { label: "Game Dev" },
  "graphic-design": { label: "Graphic Design" },
  "software-dev": { label: "Software Dev" },
};

function stripBio(): string {
  for (const block of profile.bio) {
    if (block._type === "block" && block.children?.length) {
      return block.children.map((c) => c.text ?? "").join("").slice(0, 140);
    }
  }
  return "";
}

export function LandingMonolith() {
  const bioExcerpt = stripBio();
  const portals: ModePortal[] = profile.modePortals ?? [];

  return (
    <section className="min-h-[calc(100dvh-5rem)] flex flex-col justify-between px-6 py-8 md:px-12 lg:px-20">
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="font-display font-bold leading-[0.85] tracking-tighter text-text select-none break-words"
            style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}>
          {profile.name}
        </h1>
        {profile.headline && (
          <Text size="lg" muted className="mt-2 max-w-2xl text-balance">
            {profile.headline}
          </Text>
        )}
        {bioExcerpt && (
          <Text size="md" muted className="mt-3 max-w-xl text-pretty">
            {bioExcerpt}
          </Text>
        )}
      </div>

      <motion.div
        className="flex flex-col gap-4 md:flex-row md:gap-6 pb-4"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.15 } },
        }}
      >
        {portals.map((portal) => {
          const modeInfo = modeLabels[portal.mode] ?? { label: portal.mode };
          const linkTo = `/${portal.mode}`;
          return (
            <motion.div
              key={portal.mode}
              className="flex-1"
              variants={{
                hidden: { y: 32, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <Link
                to={linkTo}
                data-mode={portal.mode}
                className={cn(
                  "group relative flex flex-col gap-2 border-2 border-border",
                  "p-5 md:p-6 bg-surface h-full",
                  "transition-all duration-300",
                  "hover:-translate-y-1 hover:border-accent hover:bg-surface-elevated",
                  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
                )}
              >
                <Badge variant="outline" className="self-start">
                  {modeInfo.label}
                </Badge>
                <Heading level={3} className="mt-1">
                  {portal.portalTitle}
                </Heading>
                {portal.portalTagline && (
                  <Text size="sm" muted>
                    {portal.portalTagline}
                  </Text>
                )}
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
