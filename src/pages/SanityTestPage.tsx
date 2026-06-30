import { useEffect, useState } from "react";
import { client } from "../lib/sanity";
import {
  profileQuery,
  educationQuery,
  experienceQuery,
  projectsQuery,
  blogPostsQuery,
  skillsQuery,
} from "../lib/queries";
import { useMode } from "../contexts/ModeContext";
import { Heading, Text, Badge, Divider, Stack, Card } from "../components/ui";
import type { Profile, Education, Experience, Project, BlogPost, Skill } from "../lib/types";

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

function useSanityFetch<T>(query: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true, error: null });

    client
      .fetch<T>(query)
      .then((result) => {
        if (!cancelled) setState({ data: result, loading: false, error: null });
      })
      .catch((err) => {
        if (!cancelled) setState({ data: null, loading: false, error: err.message });
      });

    return () => { cancelled = true; };
  }, [query]);

  return state;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card variant="bordered" pad="md" className="my-4">
      <Heading level={2}>{title}</Heading>
      <Divider weight="sm" />
      {children}
    </Card>
  );
}

function FetchResult<T>({ state, render }: { state: FetchState<T>; render: (data: T) => React.ReactNode }) {
  if (state.loading) return <Text muted>Loading…</Text>;
  if (state.error) return <Text muted>Error: {state.error}</Text>;
  if (state.data === null || (Array.isArray(state.data) && state.data.length === 0))
    return <Text muted>No data</Text>;
  return <>{render(state.data)}</>;
}

import { PageReveal } from "../components/ui/PageReveal";

export function SanityTestPage() {
  const { mode } = useMode();

  const profile = useSanityFetch<Profile>(profileQuery);
  const education = useSanityFetch<Education[]>(educationQuery(mode));
  const experience = useSanityFetch<Experience[]>(experienceQuery(mode));
  const projects = useSanityFetch<Project[]>(projectsQuery(mode));
  const blogPosts = useSanityFetch<BlogPost[]>(blogPostsQuery(mode));
  const skills = useSanityFetch<Skill[]>(skillsQuery(mode));

  return (
    <PageReveal title="SANITY TEST">
    <div className="max-w-4xl mx-auto p-6">
      <Heading level={1}>Sanity Integration Test</Heading>
      <Text muted size="lg">
        Active mode: <Badge variant="accent">{mode}</Badge>
      </Text>
      <Divider weight="md" />

      <Section title="Profile">
        <FetchResult state={profile} render={(data) => (
          <Stack gap="sm">
            <Text><strong>Name:</strong> {data.name}</Text>
            <Text><strong>Headline:</strong> {data.headline}</Text>
            <Text><strong>Email:</strong> {data.email}</Text>
            <Text><strong>Portals:</strong> {data.modePortals?.length ?? 0}</Text>
          </Stack>
        )} />
      </Section>

      <Section title="Education">
        <FetchResult state={education} render={(data) => (
          <Stack gap="sm">
            {data.map((item) => (
              <Text key={item._id}>
                {item.degree} — {item.institution} ({item.modes?.join(", ")})
              </Text>
            ))}
          </Stack>
        )} />
      </Section>

      <Section title="Experience">
        <FetchResult state={experience} render={(data) => (
          <Stack gap="sm">
            {data.map((item) => (
              <Text key={item._id}>
                {item.role} @ {item.company} ({item.modes?.join(", ")})
              </Text>
            ))}
          </Stack>
        )} />
      </Section>

      <Section title="Projects">
        <FetchResult state={projects} render={(data) => (
          <Stack gap="sm">
            {data.map((item) => (
              <Text key={item._id}>
                {item.title} ({item.modes?.join(", ")})
              </Text>
            ))}
          </Stack>
        )} />
      </Section>

      <Section title="Blog Posts">
        <FetchResult state={blogPosts} render={(data) => (
          <Stack gap="sm">
            {data.map((item) => (
              <Text key={item._id}>
                {item.title} — {new Date(item.publishedAt).toLocaleDateString()}
              </Text>
            ))}
          </Stack>
        )} />
      </Section>

      <Section title="Skills">
        <FetchResult state={skills} render={(data) => (
          <Stack gap="sm">
            {data.map((item) => (
              <Text key={item._id}>
                {item.name} ({item.category}) — {item.proficiency}/5
              </Text>
            ))}
          </Stack>
        )} />
      </Section>
    </div>
    </PageReveal>
  );
}
