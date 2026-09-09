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
  reelUrl?: string;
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
  institutionUrl?: string;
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
  companyUrl?: string;
  role: string;
  location?: string;
  remote?: boolean;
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

/**
 * A single quantified outcome, meant to render as a mono-labelled
 * ledger row: value first (the number), label underneath (what it means).
 * e.g. { value: "1,726", label: "Contacts verified" }
 */
export interface Metric {
  value: string;
  label: string;
}

/**
 * One longer-form section of a project's write-up — used for the
 * "case study" part of a detail page when a project has more to say
 * than the short description covers. Optional: most projects won't
 * need this, a handful of flagship ones will.
 */
export interface CaseStudySection {
  heading: string;
  body: RichTextBlock[];
}

export type ProjectLinkKind =
  | "live"
  | "source"
  | "case-study"
  | "design-file"
  | "store"
  | "video"
  | "press"
  | "other";

export interface ProjectLink {
  label: string;
  url: string;
  kind: ProjectLinkKind;
}

export type ProjectStatus = "concept" | "in-progress" | "completed" | "archived";

/**
 * One website inside a client-work collection. Rendered as its own preview
 * frame and live link in the detail-page carousel.
 */
export interface ClientSite {
  title: string;
  tagline?: string;
  description?: string;
  role?: string;
  client?: string;
  year: string;
  status?: ProjectStatus;
  technologies: string[];
  liveUrl?: string;
  previewImage?: string;
  links?: ProjectLink[];
  orientation?: "landscape" | "portrait" | "square";
}

export interface Project {
  _id: string;
  title: string;
  slug: { current: string };

  /** One-line hook, distinct from shortDescription — used on cards/ledger rows. */
  tagline?: string;
  description: string;
  shortDescription?: string;

  mode: Mode;
  category: string;

  /** What you actually did on it — "Solo developer", "Lead designer", "Frontend + design". */
  role?: string;
  /** Who it was for — "Self-initiated", "Shebre Ensemble", "Client (NDA)". */
  client?: string;

  year: string;
  /** How long it took — "3 weeks", "Jan–Mar 2025", "Ongoing". */
  duration?: string;
  status: ProjectStatus;
  featured?: boolean;
  order: number;

  // ── Media ──
  /**
   * A dedicated landing-page screenshot for the static preview frame.
   * Preferred over embedding the live site in an iframe: it's reliable
   * (no X-Frame-Options / CSP breakage), fast, and gives full control
   * over what the "fold" looks like. If omitted, the preview frame
   * falls back to a scaled, non-interactive iframe snapshot of liveUrl.
   */
  previewImage?: string;
  images: string[];
  orientation?: "landscape" | "portrait" | "square" | "";

  // ── Tech / tools ──
  technologies: string[];
  /** High-level platform tags, distinct from specific tech — ["Web"], ["Android"], ["Godot 4", "Windows"]. */
  platform?: string[];

  // ── Links ──
  /** Kept for backwards compatibility with existing render code. Prefer `links` for anything beyond these two. */
  liveUrl?: string;
  githubUrl?: string;
  links?: ProjectLink[];

  /**
   * A client-website collection. When present, the detail page renders each
   * site as its own preview frame (carousel) instead of a single preview.
   */
  clientSites?: ClientSite[];

  // ── Narrative ──
  problem?: string;
  solution?: string;
  highlights?: string[];
  metrics?: Metric[];
  caseStudy?: CaseStudySection[];

  // ── Relations ──
  /** Explicit related-project slugs. If omitted, the detail page falls back to "more in this mode". */
  relatedSlugs?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  readTime: string;
  featured?: boolean;
  mode?: Mode;
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  mode: Mode;
  proficiency: number;
  /** Optional — "Since 2022", "3+ years". Lets the skills list say more than a bar chart can. */
  experienceLabel?: string;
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