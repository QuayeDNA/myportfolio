import type { PortableTextBlock } from "@portabletext/types";

export type Mode = "game-dev" | "graphic-design" | "software-dev";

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
  bio: PortableTextBlock[];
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
  description: PortableTextBlock[];
  highlights: string[];
  logo?: unknown;
  modes: Mode[];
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
  description: PortableTextBlock[];
  highlights: string[];
  logo?: unknown;
  modes: Mode[];
  links: LinkItem[];
  order: number;
}

export interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  description: PortableTextBlock[];
  modes: Mode[];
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
  body: PortableTextBlock[];
  excerpt: string;
  coverImage?: unknown;
  modes: Mode[];
  tags: string[];
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  modes: Mode[];
  proficiency: number;
}
