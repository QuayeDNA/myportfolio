import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import {
  projects as staticProjects,
  projectCategories as staticCategories,
} from "../../constants/projectData";
import type { Project, ProjectCategory } from "../../types/project";

/** Map Supabase row → frontend Project type */
function mapProject(row: Record<string, unknown>): Project {
  return {
    id: row.id as string,
    title: row.title as string,
    description: row.description as string,
    shortDescription: (row.short_description as string) ?? "",
    category: row.category as Project["category"],
    images: (row.images as string[]) ?? [],
    technologies: (row.technologies as string[]) ?? [],
    liveUrl: (row.live_url as string) ?? undefined,
    githubUrl: (row.github_url as string) ?? undefined,
    orientation: (row.orientation as Project["orientation"]) ?? "landscape",
    year: row.year as string,
    status: (row.status as Project["status"]) ?? "completed",
    featured: (row.featured as boolean) ?? false,
  };
}

function mapCategory(row: Record<string, unknown>): ProjectCategory {
  return {
    id: row.id as string,
    name: row.name as string,
    icon: row.icon as string,
    description: (row.description as string) ?? "",
    color: (row.color as string) ?? "",
  };
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(staticProjects);
  const [categories, setCategories] =
    useState<ProjectCategory[]>(staticCategories);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let cancelled = false;

    async function fetchData() {
      try {
        const [projRes, catRes] = await Promise.all([
          supabase!.from("projects").select("*").order("created_at", { ascending: false }),
          supabase!.from("project_categories").select("*").order("sort_order"),
        ]);

        if (cancelled) return;

        if (projRes.error) throw projRes.error;
        if (catRes.error) throw catRes.error;

        setProjects(projRes.data.map(mapProject));
        setCategories(catRes.data.map(mapCategory));
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load projects");
          // Keep static data as fallback
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, []);

  return { projects, categories, loading, error };
}
