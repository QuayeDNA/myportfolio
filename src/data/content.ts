export type Mode = "game-dev" | "graphic-design" | "software-dev";

export interface RichTextBlock {
  _type: "block";
  style: string;
  children: { _type: "span"; text: string }[];
}

export interface ModePortal {
  mode: Mode;
  portalTitle: string;
  portalTagline: string;
  portalImage?: unknown;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface Profile {
  _id: string;
  name: string;
  headline: string;
  bio: RichTextBlock[];
  avatar?: unknown;
  modePortals: ModePortal[];
  socialLinks: SocialLink[];
  email: string;
  location: string;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: RichTextBlock[];
  highlights: string[];
  logo?: unknown;
  mode: Mode;
  order: number;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface Experience {
  _id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: RichTextBlock[];
  highlights: string[];
  logo?: unknown;
  mode: Mode;
  links: LinkItem[];
  order: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  description: RichTextBlock[];
  mode: Mode;
  images: unknown[];
  technologies: string[];
  links: LinkItem[];
  featured?: boolean;
  order: number;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  body: RichTextBlock[];
  excerpt: string;
  coverImage?: unknown;
  mode: Mode;
  tags: string[];
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  mode: Mode;
  proficiency: number;
}

function block(text: string): RichTextBlock[] {
  return [{ _type: "block", style: "normal", children: [{ _type: "span", text }] }];
}

/* ───────── PROFILE ───────── */

export const profile: Profile = {
  _id: "profile-1",
  name: "David Quaye",
  headline: "Game Dev / Graphic Design / Software Dev",
  bio: block("I build worlds, craft identities, and ship software. Three disciplines, one practice — making things that feel alive."),
  modePortals: [
    { mode: "game-dev", portalTitle: "Game Dev", portalTagline: "I build worlds people want to get lost in. Systems, stories, and the spaces between." },
    { mode: "graphic-design", portalTitle: "Graphic Design", portalTagline: "I craft identities that stick. Brand systems, typography, and visual language." },
    { mode: "software-dev", portalTitle: "Software Dev", portalTagline: "I ship software that matters. Clean architecture, robust APIs, thoughtful UX." },
  ],
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/QuayeDNA" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/davidquaye" },
  ],
  email: "david@quaye.dev",
  location: "Accra, Ghana",
};

/* ───────── EDUCATION ───────── */

export const education: Education[] = [
  {
    _id: "edu-1",
    institution: "University of Ghana",
    degree: "Bachelor of Science",
    field: "Computer Science",
    startDate: "2018-09-01",
    endDate: "2022-06-30",
    description: block("Studied computer science with a focus on software engineering and interactive media."),
    mode: "software-dev",
    order: 1,
    highlights: [],
  },
  {
    _id: "edu-2",
    institution: "Unity Learn Premium",
    degree: "Certificate",
    field: "Game Development",
    startDate: "2022-01-01",
    endDate: "2022-06-30",
    description: block("Completed advanced coursework in C# scripting, 3D game mechanics, and shader programming."),
    mode: "game-dev",
    order: 2,
    highlights: [],
  },
];

/* ───────── EXPERIENCE ───────── */

export const experience: Experience[] = [
  {
    _id: "exp-1",
    company: "Freelance",
    role: "Full-Stack Developer",
    startDate: "2022-07-01",
    current: true,
    description: block("Building web applications and APIs for clients using React, Node.js, and TypeScript."),
    highlights: [
      "Delivered 10+ client projects on time and within budget",
      "Built a real-time data dashboard serving 5k+ daily users",
      "Reduced API response times by 40% through query optimization",
    ],
    mode: "software-dev",
    order: 1,
    links: [],
  },
  {
    _id: "exp-2",
    company: "Indie Game Studio",
    role: "Game Developer",
    startDate: "2023-01-01",
    endDate: "2024-06-30",
    description: block("Developed 2D and 3D games using Unity and C#, from concept to release."),
    highlights: [
      "Shipped 3 indie games on itch.io with combined 10k+ downloads",
      "Implemented procedural level generation for a roguelike dungeon crawler",
      "Optimized render pipelines for consistent 60fps on mobile targets",
    ],
    mode: "game-dev",
    order: 2,
    links: [],
  },
  {
    _id: "exp-3",
    company: "Creative Agency",
    role: "Graphic Designer",
    startDate: "2021-06-01",
    endDate: "2023-12-31",
    description: block("Designed brand identities, print materials, and digital assets for diverse clients."),
    highlights: [
      "Developed brand identity systems for 8 startups",
      "Designed a 200+ page magazine layout with custom typography",
      "Created social media templates reaching 500k+ impressions monthly",
    ],
    mode: "graphic-design",
    order: 3,
    links: [],
  },
];

/* ───────── PROJECTS ───────── */

export const projects: Project[] = [
  {
    _id: "proj-1",
    title: "Phosphor Brutalism",
    slug: { current: "phosphor-brutalism" },
    description: block("A brutalist design system and component library built with React, Motion, and Tailwind CSS."),
    mode: "software-dev",
    technologies: ["React", "TypeScript", "Motion", "Tailwind CSS"],
    featured: true,
    order: 1,
    images: [],
    links: [],
  },
  {
    _id: "proj-2",
    title: "Nexus Drift",
    slug: { current: "nexus-drift" },
    description: block("A neon-punk racing game built in Unity with procedural track generation and drift mechanics."),
    mode: "game-dev",
    technologies: ["Unity", "C#", "Shader Graph", "ProBuilder"],
    featured: true,
    order: 2,
    images: [],
    links: [],
  },
  {
    _id: "proj-3",
    title: "Brand Studio Toolkit",
    slug: { current: "brand-studio-toolkit" },
    description: block("A comprehensive brand identity system including logos, typography, color palettes, and guidelines."),
    mode: "graphic-design",
    technologies: ["Figma", "Illustrator", "After Effects", "Photoshop"],
    featured: true,
    order: 3,
    images: [],
    links: [],
  },
];

/* ───────── SKILLS ───────── */

export const skills: Skill[] = [
  { _id: "sk-1", name: "React", category: "Frontend", mode: "software-dev", proficiency: 5 },
  { _id: "sk-2", name: "TypeScript", category: "Languages", mode: "software-dev", proficiency: 5 },
  { _id: "sk-3", name: "Node.js", category: "Backend", mode: "software-dev", proficiency: 4 },
  { _id: "sk-4", name: "PostgreSQL", category: "Backend", mode: "software-dev", proficiency: 4 },
  { _id: "sk-5", name: "Unity", category: "Engine", mode: "game-dev", proficiency: 4 },
  { _id: "sk-6", name: "C#", category: "Languages", mode: "game-dev", proficiency: 4 },
  { _id: "sk-7", name: "Blender", category: "3D", mode: "game-dev", proficiency: 3 },
  { _id: "sk-8", name: "Shader Graph", category: "Graphics", mode: "game-dev", proficiency: 3 },
  { _id: "sk-9", name: "Figma", category: "Design", mode: "graphic-design", proficiency: 5 },
  { _id: "sk-10", name: "Illustrator", category: "Design", mode: "graphic-design", proficiency: 4 },
  { _id: "sk-11", name: "Typography", category: "Design", mode: "graphic-design", proficiency: 4 },
];

/* ───────── BLOG POSTS ───────── */

export const blogPosts: BlogPost[] = [
  {
    _id: "bp-1",
    title: "Building a Brutalist Design System with React",
    slug: { current: "brutalist-design-system-react" },
    publishedAt: "2026-06-15T12:00:00Z",
    excerpt: "Lessons learned from building Phosphor Brutalism — a design system that embraces raw aesthetics without sacrificing usability.",
    body: block("Brutalism in design is about honesty. Raw materials, structural expression, and unapologetic functionality. Translating that to a React component library means making deliberate choices about spacing, typography, and interaction patterns."),
    mode: "software-dev",
    tags: ["react", "design-systems", "css"],
  },
  {
    _id: "bp-2",
    title: "Procedural Generation in Unity",
    slug: { current: "procedural-generation-unity" },
    publishedAt: "2026-05-20T12:00:00Z",
    excerpt: "How I built a procedural dungeon generator for a roguelike game using Unity's job system and custom scripting.",
    body: block("Procedural generation is a powerful tool for creating replayable game experiences. In this post, I walk through the architecture of a dungeon generator that creates unique layouts every playthrough."),
    mode: "game-dev",
    tags: ["unity", "csharp", "game-dev"],
  },
];

/* ───────── FILTER HELPERS ───────── */

export function getEducation(mode: Mode): Education[] {
  return education.filter((e) => e.mode === mode).sort((a, b) => a.order - b.order);
}

export function getExperience(mode: Mode): Experience[] {
  return experience.filter((e) => e.mode === mode).sort((a, b) => a.order - b.order);
}

export function getProjects(mode: Mode): Project[] {
  return projects.filter((p) => p.mode === mode).sort((a, b) => a.order - b.order);
}

export function getSkills(mode: Mode): Skill[] {
  return skills.filter((s) => s.mode === mode);
}

export function getBlogPosts(mode: Mode): BlogPost[] {
  return blogPosts.filter((b) => b.mode === mode);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug.current === slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug.current === slug);
}
