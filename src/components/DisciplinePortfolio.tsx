import { useEffect } from "react";
import { useMode, type Mode } from "../contexts/ModeContext";
import {
  profile,
  getEducation,
  getExperience,
  getProjects,
  getSkills,
} from "../data/content";
import { Heading, Text } from "../components/ui";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="my-8">
      <Heading level={2} className="font-display uppercase tracking-wider text-accent text-lg mb-4">
        {title}
      </Heading>
      {children}
    </section>
  );
}

interface DisciplinePortfolioProps {
  mode: Mode;
}

export function DisciplinePortfolio({ mode }: DisciplinePortfolioProps) {
  const { setMode } = useMode();

  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);

  const portal = profile.modePortals?.find((p) => p.mode === mode);
  const education = getEducation(mode);
  const experience = getExperience(mode);
  const projects = getProjects(mode);
  const skills = getSkills(mode);

  const modeLabels: Record<string, string> = {
    "game-dev": "Game Dev",
    "graphic-design": "Graphic Design",
    "software-dev": "Software Dev",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pt-8 pb-20">
      <header className="mb-12">
        <span className="tag">{modeLabels[mode]}</span>
        {portal && (
          <>
            <Heading level={1} className="font-display text-5xl mt-2 mb-2">
              {portal.portalTitle}
            </Heading>
            <Text size="lg" muted>
              {portal.portalTagline}
            </Text>
          </>
        )}
      </header>

      <Section title="Learn">
        {education.length > 0 ? (
          <div className="flex flex-col gap-3">
            {education.map((item) => (
              <div key={item._id} className="border-t-[3px] border-text pt-4 pb-4">
                <Heading level={3} className="font-display text-xl">
                  {item.degree} &mdash; {item.institution}
                </Heading>
                <Text size="sm" muted>
                  {item.field} &middot; {item.startDate} &ndash; {item.endDate || "Present"}
                </Text>
                {item.highlights?.length > 0 && (
                  <ul className="list-disc list-inside mt-2 text-sm text-text opacity-60 space-y-1">
                    {item.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ) : (
          <Text muted>No education entries yet.</Text>
        )}
      </Section>

      <div className="border-t-[3px] border-text my-8" />

      <Section title="Work">
        {experience.length > 0 ? (
          <div className="flex flex-col gap-3">
            {experience.map((item) => (
              <div key={item._id} className="border-t-[3px] border-text pt-4 pb-4">
                <Heading level={3} className="font-display text-xl">
                  {item.role} @ {item.company}
                </Heading>
                <Text size="sm" muted>
                  {item.location} &middot; {item.startDate} &ndash; {item.endDate || "Present"}
                </Text>
                {item.highlights?.length > 0 && (
                  <ul className="list-disc list-inside mt-2 text-sm text-text opacity-60 space-y-1">
                    {item.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ) : (
          <Text muted>No experience entries yet.</Text>
        )}
      </Section>

      <div className="border-t-[3px] border-text my-8" />

      <Section title="Play">
        {projects.length > 0 ? (
          <div className="flex flex-col gap-3">
            {projects.map((item) => (
              <div key={item._id} className="border-t-[3px] border-text pt-4 pb-4">
                <Heading level={3} className="font-display text-xl">
                  {item.title}
                </Heading>
                {item.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {item.technologies.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <Text muted>No projects yet.</Text>
        )}
      </Section>

      <div className="border-t-[3px] border-text my-8" />

      <Section title="Skills">
        {skills.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {skills.map((item) => (
              <div key={item._id} className="border-t-[3px] border-text pt-3">
                <Text mono>{item.name}</Text>
                <Text size="sm" muted>{item.category}</Text>
              </div>
            ))}
          </div>
        ) : (
          <Text muted>No skills yet.</Text>
        )}
      </Section>
    </div>
  );
}
