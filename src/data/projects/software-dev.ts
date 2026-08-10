import type { Project } from "../../types";

export const softwareDevProjects: Project[] = [
  {
    _id: "proj-portfolio-v2",
    title: "Personal Portfolio Website",
    slug: { current: "personal-portfolio-website" },
    tagline: "The site you're looking at",
    description:
      "A brutalist portfolio built with React 19, TypeScript, and Tailwind CSS v4 — type and space only, no cards, no gradients. Responses that respect reduced motion.",
    shortDescription: "This site — a brutalist portfolio in React 19 and TypeScript",
    mode: "software-dev",
    category: "software",
    role: "Solo developer & designer",
    client: "Self-initiated",
    year: "2024",
    duration: "Ongoing",
    status: "in-progress",
    featured: true,
    order: 1,

    previewImage: "/assets/projects/portfolio-v2/preview.png",
    images: [
      "/assets/projects/portfolio-v2/home.png",
      "/assets/projects/portfolio-v2/works.png",
      "/assets/projects/portfolio-v2/detail.png",
    ],
    orientation: "landscape",

    technologies: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite", "Motion"],
    platform: ["Web"],

    liveUrl: "https://quayedna-portfolio.vercel.app",
    githubUrl: "https://github.com/QuayeDNA/myportfolio",

    problem:
      "A single aesthetic can't honestly represent three practices — software, graphic design, and game dev — without flattening two of them into decoration.",
    solution:
      "A section-scoped mode system: one shared typographic shell (the Typographic Ledger), with a single governed \"rider\" per discipline — a motion primitive for game-dev, an image treatment for graphic-design — instead of three unrelated skins.",
    highlights: [
      "Built a token-driven brutalist design system: three colors, two typefaces, one rule device",
      "Designed section-scoped mode riders so each discipline gets one signature move, not a full re-skin",
      "Replaced an embedded live-site iframe with a static, non-scrollable preview frame",
    ],
    metrics: [
      { value: "3", label: "Modes, one shell" },
      { value: "2", label: "Typefaces, system-wide" },
    ],

    relatedSlugs: ["elms-exams-logistic-management-system"],
  },

  {
    _id: "proj-elms",
    title: "ELMS — Exams Logistic Management System",
    slug: { current: "elms-exams-logistic-management-system" },
    tagline: "Exam season, without the spreadsheet chaos",
    description:
      "ELMS handles the chaos of exam season. Real-time scheduling, automated notifications, incident reporting, and resource allocation for institutions that need to run an exam period without losing their minds.",
    shortDescription: "Exam logistics management without the spreadsheet chaos",
    mode: "software-dev",
    category: "software",
    role: "Full-stack developer",
    client: "Academic institution (in development)",
    year: "2024",
    status: "in-progress",
    featured: true,
    order: 2,

    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    ],
    orientation: "landscape",

    technologies: ["React", "Node.js", "Firebase", "TypeScript", "Material-UI", "Express.js"],
    platform: ["Web"],

    githubUrl: "https://github.com/QuayeDNA/ELMS_WORKSPACE",
  },

  // ...the remaining software-dev projects (mobile data e-commerce, guidance
  // & counseling, digital business card, financial literacy app, campus
  // guide, classroom booking, Shebre) move here unchanged from data.ts —
  // omitted for length. Each can pick up tagline/role/client/metrics/
  // highlights/caseStudy incrementally, whenever there's something worth
  // saying beyond the existing description.
];