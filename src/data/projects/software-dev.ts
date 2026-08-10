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
    _id: "proj-edunexus",
    title: "EduNexus",
    slug: { current: "edunexus" },
    tagline: "One platform. Every learner. Every school.",
    description:
      "A production-ready, multi-tenant K-12 school management system built for Ghana and West Africa, configurable for British and American curricula. Next.js on a Turborepo monorepo with a PostgreSQL data layer — attendance, grades, timetables, and parent communication in one tenant-aware codebase.",
    shortDescription: "Multi-tenant K-12 school management for West Africa",
    mode: "software-dev",
    category: "software",
    role: "Founding developer",
    client: "Commercial — multi-tenant SaaS",
    year: "2026",
    duration: "Ongoing",
    status: "in-progress",
    featured: true,
    order: 2,

    images: [],
    orientation: "landscape",

    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Auth.js", "Turborepo"],
    platform: ["Web"],

    problem:
      "West African schools run on a patchwork of paper registers and disconnected spreadsheets, and the single-tenant software that exists forces every school to stand up its own copy — so a district going digital starts from zero per school.",
    solution:
      "A multi-tenant platform where every school shares one managed codebase with tenant-scoped data, curriculum configuration per system (British or American), and role-based access for staff, students, and parents — one deployment, many schools.",
    highlights: [
      "Designed a tenant-scoped data model so schools share infrastructure without sharing records",
      "Curriculum config toggles between British and American systems rather than forking the app",
      "Kept the shared packages and deployments in lockstep with a Turborepo monorepo",
    ],
    metrics: [
      { value: "1", label: "Codebase, many tenants" },
      { value: "2", label: "Curricula supported" },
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
    duration: "Ongoing",
    status: "in-progress",
    featured: true,
    order: 3,

    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    ],
    orientation: "landscape",

    technologies: ["React", "React Native", "Node.js", "Socket.IO", "PostgreSQL", "TypeScript"],
    platform: ["Web", "Mobile"],

    problem:
      "Exam periods at institutions are still run on paper — schedules, venue changes, and incident reports chased through corridors and spreadsheets, with no single source of truth for who invigilates where and when.",
    solution:
      "A cross-platform system where schedules are real-time, notifications and incidents update over a live connection instead of email chains, and resource allocation is visible to everyone who needs it at once.",
    highlights: [
      "Built real-time scheduling and incident reporting across web and mobile clients",
      "Automated notification flow replaces manual chasing during exam windows",
      "Resource allocation dashboard gives coordinators one view of the whole period",
    ],
  },

  {
    _id: "proj-telecom-storefront",
    title: "Telecom Storefront System",
    slug: { current: "telecom-storefront-system" },
    tagline: "Three telecom brands, one backend",
    description:
      "A storefront and management dashboard system shipped for three telecom brands — BryteLinks, Directdata, and Caskmaf Datahub. One Express and MongoDB API serves all three storefronts, each a React 19 storefront with its own identity, splash entry flow, and dark-first theming.",
    shortDescription: "Multi-brand telecom storefronts on a shared API",
    mode: "software-dev",
    category: "software",
    role: "Full-stack developer",
    client: "Telecom brands (BryteLinks, Directdata, Caskmaf)",
    year: "2026",
    duration: "Ongoing",
    status: "in-progress",
    featured: true,
    order: 4,

    images: [],
    orientation: "landscape",

    technologies: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite", "Express 5", "MongoDB"],
    platform: ["Web"],

    liveUrl: "https://brytelinks.com",

    problem:
      "Three telecom brands needed storefronts and management dashboards, but running three independent stacks would have tripled the maintenance and drifted their data models apart.",
    solution:
      "One Express and MongoDB API shared by all three storefronts, with each brand as a thin React 19 client — its own visual identity and splash flow, but the same contracts, auth, and data layer underneath.",
    highlights: [
      "Designed a single API contract that three brand storefronts consume unchanged",
      "Per-brand theming and splash entry flows without forking the codebase",
      "Dashboard screens for admin management shared across all three brands",
    ],
  },

  {
    _id: "proj-momobridge",
    title: "MomoBridge",
    slug: { current: "momobridge" },
    tagline: "On-device mobile money verification",
    description:
      "An Android app that verifies mobile money payments without a backend. It intercepts MoMo SMS, parses the transaction locally on the device, and relays verification over a WebSocket — no server, no cloud, no stored messages.",
    shortDescription: "Android mobile money verification, all on-device",
    mode: "software-dev",
    category: "software",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2026",
    status: "completed",
    featured: true,
    order: 5,
    liveUrl: "http://momo-bridge.vercel.app/",
    images: [],
    orientation: "portrait",

    technologies: ["Android", "Kotlin", "SMS Parsing", "WebSocket"],
    platform: ["Android"],

    problem:
      "Verifying a mobile money payment usually means standing up a backend that intercepts and stores people's transaction SMS — a privacy liability, and a whole server to run and secure.",
    solution:
      "Keep the parsing on the device: intercept the MoMo SMS, extract the transaction locally, and only relay a verification signal over a WebSocket — no backend, no stored message bodies.",
    highlights: [
      "Parsed transaction SMS entirely on-device so message content never leaves the phone",
      "WebSocket relay for verification signals without a persistent backend",
      "Zero-server architecture that works with no cloud infrastructure",
    ],
  },

  {
    _id: "proj-cyber-guidance",
    title: "Cyber Guidance App",
    slug: { current: "cyber-guidance-app" },
    tagline: "Connecting students with counselors",
    description:
      "A counseling platform for Takoradi Technical University that connects students with qualified counselors. Session booking, real-time chat, and video and audio calls — built so academic and personal support is one tap away.",
    shortDescription: "Student counseling with booking and live sessions",
    mode: "software-dev",
    category: "software",
    role: "Full-stack developer",
    client: "Takoradi Technical University",
    year: "2024",
    status: "completed",
    order: 6,

    images: [],
    orientation: "landscape",

    technologies: ["React", "TypeScript", "WebRTC", "Socket.IO", "REST API"],
    platform: ["Web"],

    githubUrl: "https://github.com/QuayeDNA/CyberGuidance",

    problem:
      "Students needing support had to find a counselor through word of mouth and offices, with no way to see availability or talk outside fixed hours.",
    solution:
      "A platform where students book sessions with qualified counselors and talk in real time over chat, video, or audio — making the support line a product, not a queue.",
    highlights: [
      "Session booking flow lets students pick a counselor and a time",
      "Real-time chat, video, and audio calls keep support accessible beyond office hours",
      "Built for Takoradi Technical University's student body",
    ],
  },

  {
    _id: "proj-gamehub-mobile",
    title: "GameHub Mobile",
    slug: { current: "gamehub-mobile" },
    tagline: "A mobile-first web games portal",
    description:
      "A cyberpunk-themed, mobile-first games portal — Friv or Y8, rebuilt for phone browsers. Pulls 400+ free-to-play games from the FreeToGame API with real thumbnails, genre filters, search, and detail pages, with an offline mock fallback when the API is unreachable.",
    shortDescription: "Mobile-first portal for 400+ free-to-play games",
    mode: "software-dev",
    category: "software",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2026",
    status: "completed",
    featured: true,
    order: 7,

    images: [],
    orientation: "portrait",

    technologies: ["React", "TypeScript", "FreeToGame API", "CSS"],
    platform: ["Web (mobile-first)"],

    githubUrl: "https://github.com/QuayeDNA/gamehub-mobile",

    problem:
      "Game portals are built for desktop first and buried in clutter; on a phone they're a wall of thumbnails with no way to filter 400+ titles down to something you actually want to play.",
    solution:
      "A mobile-first portal with bottom navigation and touch gestures — genre filters, search, and real metadata from the FreeToGame API, styled in a cyberpunk neon so the portal itself has a personality.",
    highlights: [
      "400+ free-to-play games with real thumbnails and metadata, no API key required",
      "Genre browsing and search tuned for thumb-driven mobile navigation",
      "Offline mock fallback and a CORS proxy fallback so the portal never hard-fails",
    ],
  },

  {
    _id: "proj-skaflo",
    title: "skaflo",
    slug: { current: "skaflo" },
    tagline: "Scaffold folder structures, not boilerplate",
    description:
      "A CLI tool that generates clean, organized folder structures for modern development projects. No files, no boilerplate — just professional directory hierarchies in seconds.",
    shortDescription: "CLI that scaffolds professional directory hierarchies",
    mode: "software-dev",
    category: "software",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2026",
    status: "completed",
    order: 8,

    images: [],
    orientation: "landscape",

    technologies: ["Node.js", "TypeScript", "CLI"],
    platform: ["CLI"],

    githubUrl: "https://github.com/QuayeDNA/skaflo",
  },

  {
    _id: "proj-easel",
    title: "EASEL",
    slug: { current: "easel" },
    tagline: "A color palette maker for the browser",
    description:
      "A React-based color palette maker app. Build, save, and explore palettes with a clean interface built around the color itself.",
    shortDescription: "Browser-based color palette maker",
    mode: "software-dev",
    category: "software",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2025",
    status: "completed",
    order: 9,

    images: [],
    orientation: "landscape",

    technologies: ["React", "JavaScript"],
    platform: ["Web"],

    githubUrl: "https://github.com/QuayeDNA/EASEL",
  },

  {
    _id: "proj-financial-literacy",
    title: "Financial Literacy Mobile App",
    slug: { current: "financial-literacy-mobile-app" },
    tagline: "Money skills, in your pocket",
    description:
      "A Kotlin mobile app for improving financial literacy — interactive lessons, budget tracking, investment guidance, and financial goal setting, built with Material Design.",
    shortDescription: "Kotlin app for financial education and budgeting",
    mode: "software-dev",
    category: "software",
    role: "Android developer",
    client: "Self-initiated",
    year: "2025",
    status: "completed",
    order: 10,

    images: [
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=800&fit=crop",
    ],
    orientation: "portrait",

    technologies: ["Kotlin", "Android Studio", "Firebase", "Material Design"],
    platform: ["Android"],

    githubUrl: "https://github.com/QuayeDNA/Financial-Literacy-Kotlin",
  },

  {
    _id: "proj-markdown-editor",
    title: "Markdown Editor",
    slug: { current: "markdown-editor" },
    tagline: "Write markdown, preview instantly",
    description:
      "An in-browser markdown editor with live preview — no setup, no dependencies beyond the browser.",
    shortDescription: "In-browser markdown editor with live preview",
    mode: "software-dev",
    category: "software",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2025",
    status: "completed",
    order: 11,

    images: [],
    orientation: "landscape",

    technologies: ["JavaScript", "HTML", "CSS"],
    platform: ["Web"],

    githubUrl: "https://github.com/QuayeDNA/Markdown_Editor",
  },

  {
    _id: "proj-client-websites",
    title: "Client Websites",
    slug: { current: "client-websites" },
    tagline: "Three brands, three stacks, one practice",
    description:
      "A collection of client websites built end to end — Shebre (music & dance ensemble), Osuele Ventures (telecom, construction, sports), and GG-Prosperity Ventures (sustainable energy & agriculture). Each is a live product with its own content model, design system, and stack, rendered here as a single body of client work.",
    shortDescription: "Three live client sites, one practice",
    mode: "software-dev",
    category: "client-websites",
    role: "Frontend developer",
    client: "Shebre, Osuele Ventures, GG-Prosperity Ventures",
    year: "2025–2026",
    duration: "2025–2026",
    status: "completed",
    order: 12,

    images: [],
    orientation: "landscape",

    technologies: ["Next.js", "React", "TypeScript", "Vite", "Tailwind CSS", "Sanity"],
    platform: ["Web"],

    clientSites: [
      {
        title: "Shebre",
        tagline: "Music & Dance Ensemble, Accra",
        description:
          "Live drum & dance ensemble carrying rhythm, voice, and movement from Ghana's coastlines and market squares to any stage, hall, or courtyard. Design language drawn from Ghanaian print ephemera — concert flyers, kente cloth, rubber stamps — not template defaults.",
        role: "Frontend developer",
        client: "Shebre",
        year: "2026",
        status: "completed",
        technologies: ["Next.js 16", "Sanity", "Tailwind CSS v4", "React Hook Form", "Resend", "Zod"],
        liveUrl: "https://shebre.com",
        orientation: "landscape",
      },
      {
        title: "Osuele Ventures",
        tagline: "Telecom, construction, and a sports club in one site",
        description:
          "Official website for Osuele Ventures, a multidisciplinary business providing telecommunications, construction, civil engineering, and sports club services in Ghana. Six pages, responsive, with SEO metadata and structured data throughout.",
        role: "Frontend developer",
        client: "Osuele Ventures",
        year: "2025",
        status: "completed",
        technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "React Router"],
        liveUrl: "https://osuele.com",
        orientation: "landscape",
      },
      {
        title: "GG-Prosperity Ventures",
        tagline: "Sustainable energy and agriculture, made presentable",
        description:
          "Production website for GG-Prosperity Ventures Limited, a Ghanaian sustainable energy and agricultural company based in Accra. Next.js App Router with Sanity schemas, Formspree contact handling, and analytics wiring.",
        role: "Frontend developer",
        client: "GG-Prosperity Ventures Limited",
        year: "2026",
        status: "completed",
        technologies: ["Next.js", "Sanity", "Tailwind CSS", "React Hook Form", "Zod", "Formspree"],
        liveUrl: "https://www.gg-prosperity.com",
        orientation: "landscape",
      },
    ],

    problem:
      "Client sites are one-off engagements — each a full brand, content model, and deployment. Listed as separate projects they read as disconnected one-offs, and a detail page built around a single preview can't represent a body of client work.",
    solution:
      "One collection entry where every site keeps its own live link, preview frame, and stack, navigable as a carousel. The practice reads as a collection — three brands, three stacks, one way of working — without flattening each site into a thumbnail.",
    highlights: [
      "Shebre — a print-ephemera design language (kente, stamps, torn paper) over Next.js and Sanity",
      "Osuele Ventures — a six-page corporate site spanning telecom, construction, and a sports club",
      "GG-Prosperity — sustainable energy & agriculture site with a full Sanity content model and analytics",
    ],
  },
];
