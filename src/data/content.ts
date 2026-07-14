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
  headline: "Full-Stack Developer / Game Developer & Graphic Designer",
  businessName: "DNA-Studios",
  portraitUrl: "",
  bio: block("Building web applications, brand identities, and interactive experiences from Accra, Ghana. Three years of full-stack development across React, Angular, and Node.js — with a side practice in UI/UX design and game prototyping."),
  modePortals: [
    { mode: "software-dev", portalTitle: "Software Dev", portalTagline: "I build software that ships. Full-stack applications, clean APIs, and interfaces people actually enjoy using." },
    { mode: "graphic-design", portalTitle: "Graphic Design", portalTagline: "I design identities that communicate. Brand systems, typography, and visual language for digital and print." },
    { mode: "game-dev", portalTitle: "Game Dev", portalTagline: "I build interactive experiences in Unity. Prototypes, prefabs, and exploratory game projects." },
  ],
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/QuayeDNA" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/david-quaye-dna" },
    { platform: "Instagram", url: "https://instagram.com/dna_nheat" },
  ],
  email: "quayedavid245@gmail.com",
  location: "Greater Accra, Ghana",
};

/* ───────── EDUCATION ───────── */

export const education: Education[] = [
  {
    _id: "edu-1",
    institution: "Takoradi Technical University",
    degree: "Bachelor of Science",
    field: "Information Technology",
    startDate: "2024-09-01",
    endDate: "2026-06-30",
    current: false,
    description: block("Completed a BSc in Information Technology with focus on software engineering and web development."),
    highlights: [],
    mode: "software-dev",
    order: 1,
  },
  {
    _id: "edu-2",
    institution: "Takoradi Technical University",
    degree: "Higher National Diploma",
    field: "Information Technology",
    startDate: "2021-09-01",
    endDate: "2024-06-30",
    current: false,
    description: block("Graduated with Second Class Upper division."),
    highlights: ["Second Class Upper (GPA: 3.4/4.0)"],
    mode: "software-dev",
    order: 2,
  },
  {
    _id: "edu-3",
    institution: "Amazon Web Services",
    degree: "AWS Certified Cloud Practitioner",
    field: "Cloud Computing",
    startDate: "2025-01-01",
    endDate: "2025-03-01",
    current: false,
    description: block("Cloud fundamentals and AWS services. Credential verified on Credly."),
    highlights: [],
    mode: "software-dev",
    order: 3,
  },
  {
    _id: "edu-4",
    institution: "Cisco Networking Academy",
    degree: "Python Essentials",
    field: "Programming",
    startDate: "2024-01-01",
    endDate: "2024-03-01",
    current: false,
    description: block("Programming fundamentals and problem-solving with Python."),
    highlights: [],
    mode: "software-dev",
    order: 4,
  },
  {
    _id: "edu-5",
    institution: "FreeCodeCamp",
    degree: "React Developer Certification",
    field: "Frontend Development",
    startDate: "2023-01-01",
    endDate: "2023-06-01",
    current: false,
    description: block("Advanced React concepts, hooks, and state management."),
    highlights: [],
    mode: "software-dev",
    order: 5,
  },
];

/* ───────── EXPERIENCE ───────── */

export const experience: Experience[] = [
  {
    _id: "exp-1",
    company: "Self-Employed",
    role: "Freelance Full-Stack Developer",
    startDate: "2025-01-01",
    current: true,
    description: block("Building web applications for clients using React, Angular, and Node.js."),
    highlights: [
      "Built 10+ responsive web applications serving 500+ users",
      "Delivered Campus Guide mobile app in React Native with 95% user satisfaction",
      "Reduced data retrieval time by 60% through optimized database queries and caching",
      "Created UI/UX designs for 8+ projects, improving user engagement by 25%",
    ],
    mode: "software-dev",
    order: 1,
    links: [],
  },
  {
    _id: "exp-2",
    company: "Amalitech Ghana",
    role: "Frontend Developer",
    location: "Takoradi, Ghana",
    startDate: "2024-01-01",
    endDate: "2025-01-01",
    description: block("Built and maintained frontend interfaces using Angular, React, and various CMS platforms."),
    highlights: [
      "Developed responsive user interfaces optimized for performance and accessibility",
      "Implemented SEO best practices improving page ranking across client sites",
      "Collaborated with cross-functional teams to ship production-ready software",
    ],
    mode: "software-dev",
    order: 2,
    links: [],
  },
  {
    _id: "exp-3",
    company: "IPMC",
    role: "Teaching Assistant, Software Engineering",
    location: "Accra, Ghana",
    startDate: "2022-01-01",
    endDate: "2023-12-01",
    description: block("Mentored students in software engineering principles and guided them through practical development projects."),
    highlights: [
      "Mentored 50+ students in software engineering, improving pass rates by 25%",
      "Conducted code reviews and provided technical guidance on React, Node.js, and database design",
      "Assisted in developing curriculum for frontend and backend programming courses",
    ],
    mode: "software-dev",
    order: 3,
    links: [],
  },
  {
    _id: "exp-4",
    company: "Kids Seminar Program",
    role: "Graphic Design Teaching Assistant",
    location: "Accra, Ghana",
    startDate: "2021-06-01",
    endDate: "2022-05-01",
    description: block("Taught basic graphic design principles to young learners using industry-standard tools."),
    highlights: [
      "Taught 30+ children graphic design fundamentals with Adobe Creative Suite",
      "Developed engaging educational materials that improved student retention by 40%",
      "Supervised hands-on design projects and delivered structured feedback",
    ],
    mode: "graphic-design",
    order: 4,
    links: [],
  },
];

/* ───────── PROJECTS ───────── */

export const projects: Project[] = [
  // ── Software Development ──
  {
    _id: "proj-portfolio-v2",
    title: "Personal Portfolio Website",
    slug: { current: "personal-portfolio-website" },
    description: block("A modern portfolio website built with React 19, TypeScript, and Tailwind CSS v4. Features responsive design, smooth animations, and optimized performance. Showcases work, skills, and experience in an interactive format with structured data for SEO."),
    mode: "software-dev",
    technologies: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite", "Motion"],
    links: [
      { label: "Live Site", url: "https://quayedna-portfolio.vercel.app" },
      { label: "Source", url: "https://github.com/QuayeDNA/myportfolio" },
    ],
    featured: true,
    order: 1,
    images: [],
  },
  {
    _id: "proj-elms",
    title: "ELMS — Exams Logistic Management System",
    slug: { current: "elms-exams-logistic-management-system" },
    description: block("A comprehensive platform for managing examination logistics. Features real-time scheduling, automated notifications, incident reporting, resource allocation, and detailed analytics for educational institutions."),
    mode: "software-dev",
    technologies: ["React", "Node.js", "Firebase", "TypeScript", "Material-UI", "Express.js"],
    links: [
      { label: "Source", url: "https://github.com/QuayeDNA/ELMS_WORKSPACE" },
    ],
    featured: true,
    order: 2,
    images: [],
  },
  {
    _id: "proj-ecommerce",
    title: "Mobile Data E-commerce Platform",
    slug: { current: "mobile-data-ecommerce-platform" },
    description: block("An e-commerce platform for mobile data trading. Features admin management for agents, real-time pricing, transaction management, and agent performance tracking. Designed for operational efficiency and user experience."),
    mode: "software-dev",
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    links: [
      { label: "Live Site", url: "https://brytelinks.com/home" },
      { label: "Source", url: "https://github.com/QuayeDNA/saas-ecommerce" },
    ],
    featured: true,
    order: 3,
    images: [],
  },
  {
    _id: "proj-counseling",
    title: "Guidance & Counseling Platform",
    slug: { current: "guidance-counseling-platform" },
    description: block("A platform connecting users with professional counselors. Features counselor matching, appointment scheduling, secure video calls, session notes, progress tracking, and a resource library."),
    mode: "software-dev",
    technologies: ["React", "Headless UI", "Video SDK", "REST API"],
    links: [
      { label: "Source", url: "https://github.com/QuayeDNA/CyberGuidance" },
    ],
    order: 4,
    images: [],
  },
  {
    _id: "proj-digital-card",
    title: "Digital Business Card Generator",
    slug: { current: "digital-business-card-generator" },
    description: block("A platform for creating, managing, and sharing digital business cards. Features customizable templates, QR code generation, contact sharing, analytics tracking, and CRM integration."),
    mode: "software-dev",
    technologies: ["React", "Java", "PostgreSQL", "QR Code API"],
    links: [
      { label: "Source", url: "https://github.com/QuayeDNA/e-business-card" },
    ],
    order: 5,
    images: [],
  },
  {
    _id: "proj-finlit",
    title: "Financial Literacy Mobile App",
    slug: { current: "financial-literacy-mobile-app" },
    description: block("A mobile app designed to improve financial literacy through interactive lessons, budget tracking, investment guidance, and goal setting. Makes financial education accessible and engaging."),
    mode: "software-dev",
    technologies: ["Kotlin", "Android Studio", "Firebase", "Material Design"],
    links: [
      { label: "Source", url: "https://github.com/QuayeDNA/Financial-Litracy-App" },
    ],
    order: 6,
    images: [],
  },

  // ── Graphic Design ──
  {
    _id: "proj-coffee-shop",
    title: "Mobile Coffee Shop UI Design",
    slug: { current: "mobile-coffee-shop-ui-design" },
    description: block("A UI/UX design for a coffee shop discovery app. Features location-based shop discovery, menu browsing, order placement, loyalty rewards, and social features for coffee enthusiasts."),
    mode: "graphic-design",
    technologies: ["Figma", "Adobe XD", "Principle"],
    featured: true,
    links: [],
    order: 7,
    images: [],
  },
  {
    _id: "proj-vector-art",
    title: "Nature-Inspired Vector Art Collection",
    slug: { current: "nature-inspired-vector-art-collection" },
    description: block("A collection of vector art inspired by natural landscapes and wildlife. Clean lines, vibrant colors, and scalable designs suitable for web, print, and branding applications."),
    mode: "graphic-design",
    technologies: ["Inkscape", "Adobe Illustrator", "Vector Graphics"],
    links: [],
    order: 8,
    images: [],
  },
  {
    _id: "proj-food-flyer",
    title: "Food Restaurant Flyer Design",
    slug: { current: "food-restaurant-flyer-design" },
    description: block("A vibrant flyer design for a restaurant showcase. Features menu highlights, special offers, and an inviting atmosphere through bold typography and mouth-watering imagery."),
    mode: "graphic-design",
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
    links: [],
    order: 9,
    images: [],
  },
  {
    _id: "proj-event-poster",
    title: "Music Festival Poster Design",
    slug: { current: "music-festival-poster-design" },
    description: block("An eye-catching poster for a major music festival. Bold typography, vibrant color schemes, and dynamic layouts capturing the energy of live music while maintaining brand consistency."),
    mode: "graphic-design",
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Typography"],
    links: [],
    order: 10,
    images: [],
  },
  {
    _id: "proj-digital-art",
    title: "Digital Art Composition",
    slug: { current: "digital-art-composition" },
    description: block("A complex digital art composition combining photographic elements, digital painting, and compositing. Explores the intersection of technology and nature."),
    mode: "graphic-design",
    technologies: ["Adobe Photoshop", "Digital Painting", "Photo Manipulation"],
    links: [],
    order: 11,
    images: [],
  },
  {
    _id: "proj-restaurant-branding",
    title: "Restaurant Brand Identity",
    slug: { current: "restaurant-brand-identity" },
    description: block("Complete brand identity for a modern restaurant chain. Includes logo design, brand guidelines, menu design, packaging, and marketing materials with a cohesive visual identity."),
    mode: "graphic-design",
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "InDesign"],
    links: [],
    order: 12,
    images: [],
  },
  {
    _id: "proj-social-campaign",
    title: "Social Media Campaign",
    slug: { current: "social-media-campaign" },
    description: block("Design assets for a comprehensive social media campaign. Instagram posts, Stories, Facebook covers, and promotional materials with a consistent visual language across all platforms."),
    mode: "graphic-design",
    technologies: ["Adobe Creative Suite", "Canva"],
    links: [],
    order: 13,
    images: [],
  },
  {
    _id: "proj-dashboard-ui",
    title: "Analytics Dashboard UI Design",
    slug: { current: "analytics-dashboard-ui-design" },
    description: block("A modern dashboard interface for a business analytics platform. Clean layouts, intuitive data visualization, responsive design, and user-friendly navigation for understanding complex data."),
    mode: "graphic-design",
    technologies: ["Figma", "Sketch", "Adobe XD"],
    links: [],
    order: 14,
    images: [],
  },
  {
    _id: "proj-app-icons",
    title: "Mobile App Icon Design Collection",
    slug: { current: "mobile-app-icon-design-collection" },
    description: block("A collection of mobile app icons for productivity, entertainment, lifestyle, and business categories. Each icon follows platform guidelines while maintaining unique visual identity."),
    mode: "graphic-design",
    technologies: ["Adobe Illustrator", "Sketch", "Icon Design"],
    links: [],
    order: 15,
    images: [],
  },

  // ── Game Development ──
  {
    _id: "proj-unity-prefabs",
    title: "Unity Prefabs Library",
    slug: { current: "unity-prefabs-library" },
    description: block("A collection of reusable Unity prefabs for various game genres. Includes character controllers, environmental objects, UI components, particle systems, and interactive elements. Optimized for performance with detailed documentation."),
    mode: "game-dev",
    technologies: ["Unity", "C#", "Blender", "3D Modeling"],
    featured: true,
    links: [],
    order: 16,
    images: [],
  },
  {
    _id: "proj-colonial-roguelike",
    title: "Colonial Africa Roguelike",
    slug: { current: "colonial-africa-roguelike" },
    description: block("A roguelike game set in a colonial African historical context. Features procedurally generated levels, turn-based combat, and cultural narratives. Currently in concept and prototyping phase."),
    mode: "game-dev",
    technologies: ["Unity", "C#", "Procedural Generation", "Game Design"],
    links: [],
    order: 17,
    images: [],
  },

  // ── Academic Projects ──
  {
    _id: "proj-campus-guide",
    title: "Campus Guide Mobile App",
    slug: { current: "campus-guide-mobile-app" },
    description: block("A React Native app for navigating university campuses. Interactive maps, building information, event schedules, real-time location tracking, and campus services directory."),
    mode: "software-dev",
    technologies: ["React Native", "JavaScript", "Maps API", "Firebase"],
    links: [
      { label: "Source", url: "https://github.com/QuayeDNA/CampusGuide" },
    ],
    featured: true,
    order: 18,
    images: [],
  },
  {
    _id: "proj-classroom-booking",
    title: "Classroom Booking Management System",
    slug: { current: "classroom-booking-management-system" },
    description: block("A full-stack web application for managing classroom reservations and scheduling. Real-time availability checking, booking management, user authentication, conflict resolution, and administrative controls."),
    mode: "software-dev",
    technologies: ["React", "Express.js", "SQLite", "Node.js"],
    links: [],
    order: 19,
    images: [],
  },
  {
    _id: "proj-exam-logistics",
    title: "Examination Logistics & Incident Management System",
    slug: { current: "examination-logistics-incident-management-system" },
    description: block("A cross-platform system for managing exam logistics and incident handling. Desktop (Electron) and mobile (React Native) clients with a Node.js backend. Exam scheduling, incident reporting, real-time monitoring, and analytics."),
    mode: "software-dev",
    technologies: ["Electron", "React Native", "Express.js", "PostgreSQL"],
    links: [
      { label: "Source", url: "https://github.com/QuayeDNA/ELMS_WORKSPACE" },
    ],
    featured: true,
    order: 20,
    images: [],
  },
];

/* ───────── SKILLS ───────── */

export const skills: Skill[] = [
  // ── Software Dev ──
  { _id: "sk-react", name: "React", category: "Frontend", mode: "software-dev", proficiency: 5 },
  { _id: "sk-typescript", name: "TypeScript", category: "Languages", mode: "software-dev", proficiency: 5 },
  { _id: "sk-nodejs", name: "Node.js", category: "Backend", mode: "software-dev", proficiency: 4 },
  { _id: "sk-postgresql", name: "PostgreSQL", category: "Backend", mode: "software-dev", proficiency: 4 },
  { _id: "sk-mongodb", name: "MongoDB", category: "Backend", mode: "software-dev", proficiency: 3 },
  { _id: "sk-firebase", name: "Firebase", category: "Backend", mode: "software-dev", proficiency: 4 },
  { _id: "sk-express", name: "Express.js", category: "Backend", mode: "software-dev", proficiency: 4 },
  { _id: "sk-angular", name: "Angular", category: "Frontend", mode: "software-dev", proficiency: 3 },
  { _id: "sk-vue", name: "Vue.js", category: "Frontend", mode: "software-dev", proficiency: 3 },
  { _id: "sk-tailwind", name: "Tailwind CSS", category: "Frontend", mode: "software-dev", proficiency: 5 },
  { _id: "sk-html", name: "HTML5/CSS3", category: "Frontend", mode: "software-dev", proficiency: 5 },
  { _id: "sk-git", name: "Git", category: "Tools", mode: "software-dev", proficiency: 4 },
  { _id: "sk-docker", name: "Docker", category: "DevOps", mode: "software-dev", proficiency: 2 },
  { _id: "sk-aws", name: "AWS", category: "Cloud", mode: "software-dev", proficiency: 3 },
  { _id: "sk-react-native", name: "React Native", category: "Mobile", mode: "software-dev", proficiency: 3 },
  { _id: "sk-rest", name: "REST APIs", category: "Backend", mode: "software-dev", proficiency: 4 },

  // ── Graphic Design ──
  { _id: "sk-figma", name: "Figma", category: "Design", mode: "graphic-design", proficiency: 5 },
  { _id: "sk-xd", name: "Adobe XD", category: "Design", mode: "graphic-design", proficiency: 4 },
  { _id: "sk-photoshop", name: "Photoshop", category: "Design", mode: "graphic-design", proficiency: 4 },
  { _id: "sk-illustrator", name: "Illustrator", category: "Design", mode: "graphic-design", proficiency: 4 },
  { _id: "sk-inkscape", name: "Inkscape", category: "Design", mode: "graphic-design", proficiency: 3 },
  { _id: "sk-canva", name: "Canva", category: "Design", mode: "graphic-design", proficiency: 3 },
  { _id: "sk-typography", name: "Typography", category: "Design", mode: "graphic-design", proficiency: 4 },
  { _id: "sk-creative-suite", name: "Adobe Creative Suite", category: "Design", mode: "graphic-design", proficiency: 4 },

  // ── Game Dev ──
  { _id: "sk-unity", name: "Unity", category: "Engine", mode: "game-dev", proficiency: 3 },
  { _id: "sk-csharp", name: "C#", category: "Languages", mode: "game-dev", proficiency: 3 },
  { _id: "sk-blender", name: "Blender", category: "3D", mode: "game-dev", proficiency: 2 },
  { _id: "sk-3d-modeling", name: "3D Modeling", category: "3D", mode: "game-dev", proficiency: 2 },
  { _id: "sk-procgen", name: "Procedural Generation", category: "Systems", mode: "game-dev", proficiency: 2 },
  { _id: "sk-shader-graph", name: "Shader Graph", category: "Graphics", mode: "game-dev", proficiency: 2 },
  { _id: "sk-game-design", name: "Game Design", category: "Design", mode: "game-dev", proficiency: 3 },
];

/* ───────── BLOG POSTS ───────── */

export const blogPosts: BlogPost[] = [];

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

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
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
