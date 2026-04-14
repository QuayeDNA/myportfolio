import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { skillsByCategory as staticSkills } from "../../constants/data";

type SkillCategory = "design" | "software" | "technical" | "gamedev";

interface SkillItem {
  id: string;
  name: string;
  level: number;
}

type SkillsByCategory = Record<SkillCategory, SkillItem[]>;

export function useSkills() {
  const [skills, setSkills] = useState<SkillsByCategory>(
    staticSkills as SkillsByCategory
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let cancelled = false;

    async function fetchData() {
      try {
        const { data, error: err } = await supabase!
          .from("skills")
          .select("*")
          .order("sort_order");

        if (cancelled) return;
        if (err) throw err;

        const grouped: SkillsByCategory = {
          design: [],
          software: [],
          technical: [],
          gamedev: [],
        };

        for (const row of data) {
          const cat = row.category as SkillCategory;
          if (grouped[cat]) {
            grouped[cat].push({
              id: row.id,
              name: row.name,
              level: row.level,
            });
          }
        }

        setSkills(grouped);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load skills");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, []);

  return { skills, loading, error };
}
