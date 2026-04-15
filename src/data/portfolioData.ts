/**
 * portfolioData.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for all content across David Quaye's portfolio.
 * Every page, section, and component pulls from this file.
 * Update here → updates everywhere.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── CONTACT ──────────────────────────────────────────────────────────────────

export const contact = {
  name: "David Quaye",
  fullName: "Quaye David Nii Ayitey",
  title: "Full-Stack Developer · Game Developer · UI/UX Designer",
  shortTitle: "Full-Stack Dev · Game Dev · Designer",
  location: "Accra, Greater Accra, Ghana",
  locationShort: "Accra, Ghana",
  phone: "+233 59 207 8372",
  email: "quayedavid245@gmail.com",
  github: "https://github.com/QuayeDNA",
  githubHandle: "QuayeDNA",
  linkedin: "https://linkedin.com/in/quayedna",
  linkedinHandle: "quayedna",
  profileImage: "/assets/profile.png",
  available: true,
  availabilityText: "Open to new projects",
  established: "2021",
} as const;

// ─── HERO ─────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Portfolio — Issue 2026",
  headlinePre: "Building things people actually",
  /** Words that cycle in the animated carousel (vertical flip) */
  headlineWords: [
    "use.",
    "love.",
    "ship.",
    "play.",
    "enjoy.",
    "remember.",
    "trust.",
    "need.",
  ],
  bio: "I'm a full-stack developer, game developer, and designer who works end-to-end — from interface pixels to backend infrastructure to interactive game worlds. I build digital products and experiences that are fast, functional, and considered.",
  ctaPrimary: { label: "View Work →", href: "/projects" },
  ctaSecondary: { label: "Let's Talk →", href: "/contact" },
  visualTitle: "Full-Stack\nDev · Game Dev\n& Design",
  visualSub: "End-to-end · Accra to global",
  stats: [
    { value: "15+", label: "Projects shipped" },
    { value: "4yr", label: "Experience" },
    { value: "3", label: "Disciplines" },
  ],
} as const;

// ─── BIO / INTRO ──────────────────────────────────────────────────────────────

export const bio = {
  pullQuote:
    "I care about the whole product — not just how it looks or how it's built, but how it works for people.",
  paragraphs: [
    "I'm David Quaye — a full-stack developer, game developer, and UI/UX designer based in Accra, Ghana. I work across the entire product stack: designing interfaces in Figma, building them in React or Angular, wiring them to robust Node.js backends, and creating interactive experiences with Unity and Godot.",
    "My background spanning web engineering, game development, and visual design means I can move fluidly between disciplines without handoff gaps. I don't just hand off wireframes or specs — I own the full thing, from concept to deployment.",
    "I've shipped web apps, mobile applications, game prototypes, and design systems for clients and products across Africa, Europe, and North America.",
  ],
  facts: [
    { label: "Based in", value: "Accra, Ghana" },
    { label: "Availability", value: "Open to opportunities", highlight: true },
    { label: "Experience", value: "4+ years" },
    { label: "Disciplines", value: "Development · Game Dev · Design" },
    { label: "Education", value: "BSc Information Technology (In Progress)" },
    { label: "Languages", value: "English (Native/Fluent)" },
  ],
} as const;

// ─── SKILLS ───────────────────────────────────────────────────────────────────

export const skills = {
  categories: [
    {
      id: "frontend",
      title: "Frontend",
      items: [
        "React.js / Next.js",
        "Angular",
        "TypeScript / JavaScript",
        "React Native / Expo",
        "HTML5 · CSS3 · SASS",
        "Tailwind CSS",
        "Responsive & Mobile-First",
      ],
    },
    {
      id: "backend",
      title: "Backend",
      items: [
        "Node.js / Express.js",
        "RESTful APIs / GraphQL",
        "PostgreSQL / MySQL",
        "MongoDB / Firebase",
        "Supabase",
        "Java",
        "C# (Unity scripting)",
      ],
    },
    {
      id: "gamedev",
      title: "Game Dev",
      items: [
        "Unity (C#)",
        "Godot (GDScript)",
        "2D / 3D game systems",
        "Physics & collision",
        "Game UI / HUD design",
        "Level design",
        "Prototyping & playtesting",
      ],
    },
    {
      id: "design",
      title: "Design",
      items: [
        "Figma / Adobe XD",
        "UI / UX Design",
        "Design Systems",
        "Prototyping & Wireframing",
        "User Research",
        "Adobe Photoshop",
        "Adobe Illustrator / Inkscape",
      ],
    },
    {
      id: "infrastructure",
      title: "Infrastructure",
      items: [
        "Git / GitHub / GitLab",
        "Docker",
        "Vite / Webpack",
        "CI/CD Pipelines",
        "AWS (Certified)",
        "Vercel / Netlify / Render",
        "Jest / Cypress",
      ],
    },
    {
      id: "cms",
      title: "CMS & Content",
      items: [
        "WordPress",
        "Contentful / Sanity",
        "Strapi (Headless)",
        "SEO Optimisation",
        "Analytics",
      ],
    },
  ],
} as const;

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────

export const experience = [
  {
    id: "freelance",
    title: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    location: "Ghana (Remote)",
    duration: "2025 – Present",
    current: true,
    type: "Freelance",
    achievements: [
      "Developed 10+ responsive web applications using React.js and Angular serving 500+ users",
      "Built Campus Guide mobile app with React Native for TTU, achieving 95% user satisfaction",
      "Increased application performance by 40% through optimisation and code refactoring",
      "Implemented RESTful APIs and database solutions reducing data retrieval time by 60%",
      "Created UI/UX designs for 8+ projects resulting in 25% increase in user engagement",
    ],
  },
  {
    id: "amalitech",
    title: "Frontend Developer",
    company: "Amalitech Ghana",
    location: "Takoradi, Ghana",
    duration: "2024 – 2025",
    current: false,
    type: "Full-time",
    achievements: [
      "Worked on frontend using Angular, React, and various CMS tools",
      "Developed responsive user interfaces and optimised web applications for performance",
      "Implemented best practices for accessibility and SEO",
      "Collaborated with cross-functional teams to deliver high-quality web solutions",
    ],
  },
  {
    id: "ipmc",
    title: "Teaching Assistant, Software Engineering",
    company: "IPMC",
    location: "Accra, Ghana",
    duration: "2022 – 2023",
    current: false,
    type: "Part-time",
    achievements: [
      "Mentored 50+ students in software engineering principles improving success rate by 25%",
      "Provided technical guidance on frontend and backend development concepts",
      "Graded assignments and conducted code reviews for programming projects",
      "Assisted with curriculum development for React.js and Node.js courses",
    ],
  },
  {
    id: "kids-seminar",
    title: "Graphic Design Teaching Assistant",
    company: "Kids Seminar Program",
    location: "Accra, Ghana",
    duration: "2021 – 2022",
    current: false,
    type: "Volunteer",
    achievements: [
      "Taught 30+ children basic graphic design principles using Adobe Creative Suite",
      "Developed engaging educational materials increasing student retention by 40%",
      "Supervised design projects and provided constructive feedback",
      "Collaborated with instructors to improve teaching methodologies",
    ],
  },
] as const;

// ─── EDUCATION ────────────────────────────────────────────────────────────────

export const education = [
  {
    id: "bsc",
    degree: "Bachelor of Science in Information Technology",
    institution: "Takoradi Technical University (TTU)",
    location: "Takoradi, Ghana",
    duration: "2024 – 2025",
    status: "In Progress — Final Year",
    grade: null,
  },
  {
    id: "hnd",
    degree: "Higher National Diploma in Information Technology",
    institution: "Takoradi Technical University (TTU)",
    location: "Takoradi, Ghana",
    duration: "2021 – 2024",
    status: "Completed",
    grade: "Second Class Upper · GPA 3.4 / 4.0",
  },
] as const;

// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────

export const certifications = [
  {
    id: "aws",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    credentialNote: "Badge verified on Credly",
    url: null,
  },
  {
    id: "python",
    name: "Python Essentials",
    issuer: "Cisco Networking Academy",
    year: "2024",
    credentialNote: "Programming fundamentals and problem-solving",
    url: null,
  },
  {
    id: "react-fcc",
    name: "React Developer Certification",
    issuer: "freeCodeCamp",
    year: "2023",
    credentialNote: "Advanced React, hooks, and state management",
    url: null,
  },
] as const;

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

export type ProjectCategory = "web" | "mobile" | "game" | "design" | "fullstack";

export type Orientation = "portrait" | "landscape" | "square";

export enum Status {
  Completed = "completed",
  InProgress = "in-progress",
  Concept = "concept"
}

export type Project = {
  id: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  stack: string[];
  github: string | null;
  live: string | null;
  year: string;
  images?: string[];
  orientation?: Orientation;
  status?: Status;
}

export const projects = [
  {
    id: "elms",
    name: "ELMS — Exams Logistic Management System",
    shortName: "ELMS",
    category: "fullstack" as ProjectCategory,
    featured: true,
    description:
      "Comprehensive platform for managing examination logistics with real-time scheduling, automated notifications, and admin dashboards. Reduced exam coordination time by 60%.",
    stack: ["React", "Node.js", "Firebase", "TypeScript"],
    github: "https://github.com/QuayeDNA/ELMS_WORKSPACE",
    live: null,
    year: "2024",
  },
  {
    id: "campus-guide",
    name: "Campus Guide Mobile App",
    shortName: "Campus Guide",
    category: "mobile" as ProjectCategory,
    featured: true,
    description:
      "React Native application for university campus navigation with interactive maps and real-time location tracking. Built for TTU — 95% user satisfaction rating.",
    stack: ["React Native", "Firebase", "Maps API", "Expo"],
    github: "https://github.com/QuayeDNA/CampusGuide",
    live: null,
    year: "2024",
  },
  {
    id: "ecommerce-data",
    name: "E-Commerce Mobile Data Platform",
    shortName: "Data Platform",
    category: "fullstack" as ProjectCategory,
    featured: true,
    description:
      "Full-stack platform for mobile data trading with admin management, real-time pricing engine, and payment integration.",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/QuayeDNA/saas-ecommerce",
    live: null,
    year: "2023",
  },
  {
    id: "biz-card",
    name: "Digital Business Card Generator",
    shortName: "BizCard Gen",
    category: "web" as ProjectCategory,
    featured: false,
    description:
      "Platform for creating and sharing digital business cards with QR code generation, analytics dashboard, and team management.",
    stack: ["React", "Java", "PostgreSQL", "QR API"],
    github: "https://github.com/QuayeDNA/e-business-card",
    live: null,
    year: "2023",
  },
] as const;

// ─── BLOG / FIELD NOTES ───────────────────────────────────────────────────────

export const blogPosts = [
  // Populate when posts are written.
  // Shape:
  // {
  //   id: "slug-here",
  //   title: "Post Title",
  //   excerpt: "Short summary...",
  //   date: "2025-04-01",
  //   readTime: "5 min read",
  //   tags: ["React", "Performance"],
  //   published: true,
  // }
] as const;

export const blogMeta = {
  placeholder: "First dispatch coming soon.",
  placeholderSub:
    "Writing on full-stack development, game dev, design, and building in Africa.",
} as const;

// ─── RESUME / CV ──────────────────────────────────────────────────────────────

export const resumeMeta = {
  pdfPath: "/assets/resume.pdf",
  downloadLabel: "Download PDF →",
  lastUpdated: "2025",
} as const;

// ─── NAVIGATION ───────────────────────────────────────────────────────────────

export const navLinks = [
  { to: "/", label: "Profile", end: true },
  { to: "/projects", label: "Work", end: false },
  { to: "/experience", label: "Experience", end: false },
  { to: "/education", label: "Education", end: false },
  { to: "/blog", label: "Blog", end: false },
  { to: "/resume", label: "Résumé", end: false },
  { to: "/contact", label: "Contact", end: false },
] as const;

// ─── TICKER ───────────────────────────────────────────────────────────────────

export const tickerItems = [
  "Available for freelance & full-time roles",
  "React · Angular · Node.js · TypeScript",
  "Full-Stack · Game Development · UI/UX Design",
  "Unity · Godot · C# · GDScript",
  "Based in Accra — working globally",
  "AWS Certified Cloud Practitioner",
  "4+ years building digital products & experiences",
  "Open to collaborations worldwide",
] as const;

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export const footerData = {
  copy: `© ${new Date().getFullYear()} David Quaye. All rights reserved.`,
  mark: "DQ",
  location: contact.locationShort,
} as const;

// ─── META / SEO ───────────────────────────────────────────────────────────────

export const siteMeta = {
  title: "David Quaye — Full-Stack Developer, Game Dev & Designer",
  description:
    "Portfolio of David Quaye — full-stack developer, game developer, and UI/UX designer based in Accra, Ghana. Building digital products and game experiences end-to-end.",
  url: "https://quayedna-portfolio.vercel.app",
  ogImage: "/assets/og-image.png",
  twitterHandle: "@quayedna",
} as const;