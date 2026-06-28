import { useEffect, useState } from "react";
import { client } from "../lib/sanity";
import {
  profileQuery,
  educationQuery,
  experienceQuery,
  projectsQuery,
  skillsQuery,
} from "../lib/queries";
import { useMode, type Mode } from "../contexts/ModeContext";
import { Heading, Text, Badge, Divider, Stack, Card } from "../components/ui";
import type { Profile, Education, Experience, Project, Skill } from "../lib/types";

type FetchState<T> = {
  data: T | null;
  loading: boolean;
};

function useFetch<T>(query: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({ data: null, loading: true });
  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true });
    client.fetch<T>(query).then((r) => {
      if (!cancelled) setState({ data: r, loading: false });
    }).catch(() => {
      if (!cancelled) setState({ data: null, loading: false });
    });
    return () => { cancelled = true; };
  }, [query]);
  return state;
}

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

function LoadingLine() {
  return <div className="h-4 w-48 bg-text-muted/10 animate-pulse rounded-none mb-2" />;
}

interface DisciplinePortfolioProps {
  mode: Mode;
}

export function DisciplinePortfolio({ mode }: DisciplinePortfolioProps) {
  const { setMode } = useMode();

  useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);

  const profile = useFetch<Profile>(profileQuery);
  const education = useFetch<Education[]>(educationQuery(mode));
  const experience = useFetch<Experience[]>(experienceQuery(mode));
  const projects = useFetch<Project[]>(projectsQuery(mode));
  const skills = useFetch<Skill[]>(skillsQuery(mode));

  const portal = profile.data?.modePortals?.find((p) => p.mode === mode);

  const modeLabels: Record<string, string> = {
    "game-dev": "Game Dev",
    "graphic-design": "Graphic Design",
    "software-dev": "Software Dev",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="mb-12">
        <Badge variant="accent">{modeLabels[mode]}</Badge>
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

      {/* Education */}
      <Section title="Learn">
        {education.loading ? (
          <LoadingLine />
        ) : education.data && education.data.length > 0 ? (
          <Stack gap="sm">
            {education.data.map((item) => (
              <Card key={item._id} variant="bordered" pad="md">
                <Heading level={3} className="font-display text-xl">
                  {item.degree} — {item.institution}
                </Heading>
                <Text size="sm" muted>
                  {item.field} &middot; {item.startDate} – {item.endDate || "Present"}
                </Text>
                {item.highlights?.length > 0 && (
                  <ul className="list-disc list-inside mt-2 text-sm text-text-muted space-y-1">
                    {item.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                )}
              </Card>
            ))}
          </Stack>
        ) : (
          <Text muted>No education entries yet.</Text>
        )}
      </Section>

      <Divider weight="sm" />

      {/* Experience */}
      <Section title="Work">
        {experience.loading ? (
          <LoadingLine />
        ) : experience.data && experience.data.length > 0 ? (
          <Stack gap="sm">
            {experience.data.map((item) => (
              <Card key={item._id} variant="bordered" pad="md">
                <Heading level={3} className="font-display text-xl">
                  {item.role} @ {item.company}
                </Heading>
                <Text size="sm" muted>
                  {item.location} &middot; {item.startDate} – {item.endDate || "Present"}
                </Text>
                {item.highlights?.length > 0 && (
                  <ul className="list-disc list-inside mt-2 text-sm text-text-muted space-y-1">
                    {item.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                )}
              </Card>
            ))}
          </Stack>
        ) : (
          <Text muted>No experience entries yet.</Text>
        )}
      </Section>

      <Divider weight="sm" />

      {/* Projects */}
      <Section title="Play">
        {projects.loading ? (
          <LoadingLine />
        ) : projects.data && projects.data.length > 0 ? (
          <Stack gap="sm">
            {projects.data.map((item) => (
              <Card key={item._id} variant="bordered" pad="md">
                <Heading level={3} className="font-display text-xl">
                  {item.title}
                </Heading>
                {item.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {item.technologies.map((t) => (
                      <Badge key={t} variant="default">{t}</Badge>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </Stack>
        ) : (
          <Text muted>No projects yet.</Text>
        )}
      </Section>

      <Divider weight="sm" />

      {/* Skills */}
      <Section title="Skills">
        {skills.loading ? (
          <LoadingLine />
        ) : skills.data && skills.data.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {skills.data.map((item) => (
              <div key={item._id} className="border-2 border-border p-3">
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
