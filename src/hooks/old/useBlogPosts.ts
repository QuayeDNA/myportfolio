import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { blogPosts as staticBlogPosts } from "../../constants/data";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage?: string;
  author?: string;
}

function mapBlogPost(row: Record<string, unknown>): BlogPost {
  return {
    id: row.id as string,
    title: row.title as string,
    excerpt: (row.excerpt as string) ?? "",
    content: (row.content as string) ?? "",
    date: row.date as string,
    readTime: (row.read_time as string) ?? "",
    tags: (row.tags as string[]) ?? [],
    coverImage: (row.cover_image as string) ?? undefined,
    author: (row.author as string) ?? "David Quaye",
  };
}

export function useBlogPosts() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(
    staticBlogPosts as BlogPost[]
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let cancelled = false;

    async function fetchData() {
      try {
        const { data, error: err } = await supabase!
          .from("blog_posts")
          .select("*")
          .order("date", { ascending: false });

        if (cancelled) return;
        if (err) throw err;

        setBlogPosts(data.map(mapBlogPost));
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load blog posts");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, []);

  return { blogPosts, loading, error };
}
