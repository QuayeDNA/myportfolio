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
  portraitUrl?: string;
  avatar?: unknown;
  businessName: string;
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
  description: string;
  shortDescription?: string;
  mode: Mode;
  category: string;
  images: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  orientation?: string;
  year?: string;
  status?: string;
  featured?: boolean;
  order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readTime: string;
  mode?: Mode;
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  mode: Mode;
  proficiency: number;
}

// Navigation item for the right sidebar
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  tooltip: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}