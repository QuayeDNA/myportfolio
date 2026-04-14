import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { resumeData as staticResumeData } from "../../constants/resumeData";
import type { ResumeData } from "../../constants/resumeData";

export function useResume() {
  const [resumeData, setResumeData] = useState<ResumeData>(staticResumeData);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let cancelled = false;

    async function fetchData() {
      try {
        const [expRes, eduRes, certRes, configRes] = await Promise.all([
          supabase!.from("experience").select("*").order("sort_order"),
          supabase!.from("education").select("*").order("sort_order"),
          supabase!.from("certifications").select("*").order("sort_order"),
          supabase!.from("resume_config").select("*"),
        ]);

        if (cancelled) return;

        if (expRes.error) throw expRes.error;
        if (eduRes.error) throw eduRes.error;
        if (certRes.error) throw certRes.error;
        if (configRes.error) throw configRes.error;

        // Build config map
        const cfg: Record<string, string> = {};
        for (const row of configRes.data) {
          cfg[row.key] = row.value;
        }

        const merged: ResumeData = {
          ...staticResumeData,
          contact: {
            ...staticResumeData.contact,
            name: cfg.name ?? staticResumeData.contact.name,
            title: cfg.title ?? staticResumeData.contact.title,
            location: cfg.location ?? staticResumeData.contact.location,
            phone: cfg.phone ?? staticResumeData.contact.phone,
            email: cfg.email ?? staticResumeData.contact.email,
            github: cfg.github ?? staticResumeData.contact.github,
            linkedin: cfg.linkedin ?? staticResumeData.contact.linkedin,
            profileImage:
              cfg.profile_image ?? staticResumeData.contact.profileImage,
          },
          summary: cfg.summary ?? staticResumeData.summary,
          experience: expRes.data.map((r) => ({
            title: r.title,
            company: r.company,
            location: r.location,
            duration: r.duration,
            responsibilities: r.responsibilities,
          })),
          education: eduRes.data.map((r) => ({
            degree: r.degree,
            institution: r.institution,
            duration: r.duration,
            grade: r.grade ?? undefined,
            status: r.status ?? undefined,
          })),
          certifications: certRes.data.map((r) => ({
            name: r.name,
            issuer: r.issuer,
            year: r.year,
            description: r.description ?? undefined,
          })),
          additional: {
            languages: cfg.languages
              ? cfg.languages.split(",")
              : staticResumeData.additional.languages,
            interests: cfg.interests
              ? cfg.interests.split(",")
              : staticResumeData.additional.interests,
            tools: cfg.tools
              ? cfg.tools.split(",")
              : staticResumeData.additional.tools,
          },
        };

        setResumeData(merged);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load resume data"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  return { resumeData, loading, error };
}
