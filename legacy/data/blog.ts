import type { BlogPost, Mode } from "../types";

export const blogPosts: BlogPost[] = [
  {
    id: "getting-started-with-react",
    title: "Getting Started with React: A Beginner's Guide",
    slug: "getting-started-with-react",
    date: "2024-09-10",
    excerpt: "The fundamentals of React, walked through by building your first component.",
    content: `# Getting Started with React\n...`,
    tags: ["React", "JavaScript", "Frontend"],
    readTime: "5 min read",
    mode: "software-dev",
  },
  {
    id: "ui-ux-design-principles",
    title: "Essential UI/UX Design Principles for Developers",
    slug: "ui-ux-design-principles",
    date: "2024-09-05",
    excerpt: "The design principles every developer should steal for better user experiences.",
    content: `# Essential UI/UX Design Principles\n...`,
    tags: ["UI/UX", "Design", "Accessibility"],
    readTime: "7 min read",
    mode: "graphic-design",
  },
  {
    id: "game-development-with-unity",
    title: "Building Your First Game with Unity",
    slug: "game-development-with-unity",
    date: "2024-08-30",
    excerpt: "Step into game development with Unity and ship your first interactive game.",
    content: `# Building Your First Game with Unity\n...`,
    tags: ["Unity", "Game Development", "C#"],
    readTime: "10 min read",
    mode: "game-dev",
  },
];

export function getBlogPosts(mode: Mode): BlogPost[] {
  return blogPosts.filter((b) => b.mode === mode);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug === slug);
}