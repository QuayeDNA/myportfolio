import React from "react";
import {
  Mode,
  Profile,
  Education,
  Experience,
  Project,
  Skill,
  BlogPost,
  RichTextBlock,
  NavItem,
  ProjectCategory,
} from "../types";
import { ResumeData } from "../types/resume";

/* ────────────────────────────────────────────────────────────────
   PORTFOLIO DATA — single source of truth
   01 · Profile
   02 · Contact
   03 · Navigation
   04 · Services
   05 · Project categories
   06 · Education
   07 · Experience
   08 · Projects
   09 · Skills
   10 · Blog posts
   11 · Resume
   12 · Helpers
   ──────────────────────────────────────────────────────────────── */

function block(text: string): RichTextBlock[] {
  return [{ _type: "block", style: "normal", children: [{ _type: "span", text }] }];
}

/* ── 01 · PROFILE ─────────────────────────────────────────────── */

export const profile: Profile = {
  _id: "profile-1",
  name: "David Quaye",
  headline: "Full-Stack Developer / Game Developer & Graphic Designer",
  businessName: "DNA-Studios",
  portraitUrl: "",
  bio: block(
    "I make things for the web, on paper, and inside engines — out of Accra, Ghana. Three years of full-stack work across React, Angular, and Node.js, with design and game prototyping on the side. I'd rather ship a little that works than a lot that doesn't."
  ),
  modePortals: [
    { mode: "software-dev", portalTitle: "Software Dev", portalTagline: "I build software that actually ships. Full-stack apps, clean APIs, and interfaces people don't have to think about." },
    { mode: "graphic-design", portalTitle: "Graphic Design", portalTagline: "I build identities that hold their own in print and on screen. Brand systems, typography, and visual language with a point of view." },
    { mode: "game-dev", portalTitle: "Game Dev", portalTagline: "I build worlds and break them. Unity prototypes, prefabs, and experimental games that are more fun than they are profitable." },
  ],
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/QuayeDNA" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/david-quaye-dna" },
    { platform: "Instagram", url: "https://instagram.com/dna_nheat" },
  ],
  email: "quayedavid245@gmail.com",
  location: "Greater Accra, Ghana",
};

/* ── 02 · CONTACT ─────────────────────────────────────────────── */

export const contactInfo = {
  phone: "+233 592 078 372",
  email: "quayedavid245@gmail.com",
  github: "https://github.com/QuayeDNA",
  linkedin: "https://linkedin.com/in/quaye-dna",
};

/* ── 03 · NAVIGATION ──────────────────────────────────────────── */

export const navigationItems: NavItem[] = [
  {
    id: "profile",
    label: "Profile",
    icon: "User",
    path: "/",
    tooltip: "Profile & About",
  },
  {
    id: "education",
    label: "Education",
    icon: "GraduationCap",
    path: "/education",
    tooltip: "Education & Courses",
  },
  {
    id: "experience",
    label: "Experience",
    icon: "Briefcase",
    path: "/experience",
    tooltip: "Work Experience",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "Code",
    path: "/projects",
    tooltip: "Projects & Portfolio",
  },
  {
    id: "resume",
    label: "Resume",
    icon: "FileText",
    path: "/resume",
    tooltip: "Download Resume",
  },
  {
    id: "contact",
    label: "Contact",
    icon: "Mail",
    path: "/contact",
    tooltip: "Get In Touch",
  },
  {
    id: "blog",
    label: "Blog",
    icon: "BookOpen",
    path: "/blog",
    tooltip: "Articles & Insights",
  },
];

/* ── 04 · SERVICES ────────────────────────────────────────────── */

export const services = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Interfaces that feel obvious. Figma, Adobe XD, and modern design principles — design that doesn't get in the way of getting things done.",
    icon: "Palette",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Responsive, interactive web applications in React and TypeScript. Fast, accessible, and built to stay fast.",
    icon: "Code",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Visual content for branding, marketing, and digital media — done with the tools the industry actually uses.",
    icon: "Image",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "game-development",
    title: "Game Development",
    description:
      "Engaging games and interactive experiences in Unity, Godot, and GDevelop — pixel art and animation included.",
    icon: "Gamepad2",
    color: "from-green-500 to-emerald-500",
  },
];

/* ── 05 · PROJECT CATEGORIES ──────────────────────────────────── */

export const projectCategories: ProjectCategory[] = [
  {
    id: "software",
    name: "Software Development",
    icon: "Code",
    description: "Web applications, mobile apps, and software solutions",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "design",
    name: "UI/UX Design",
    icon: "Palette",
    description: "User interfaces, branding, and visual design projects",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "game",
    name: "Game Development",
    icon: "Gamepad2",
    description: "Game projects, prototypes, and interactive experiences",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "academic",
    name: "Academic Projects",
    icon: "GraduationCap",
    description: "University assignments and research projects",
    color: "from-green-500 to-emerald-500",
  },
];

/* ── 06 · EDUCATION ───────────────────────────────────────────── */

export const education: Education[] = [
  {
    _id: "edu-1",
    institution: "Takoradi Technical University",
    degree: "Bachelor of Science",
    field: "Information Technology",
    startDate: "2024-09-01",
    endDate: "2026-06-30",
    current: false,
    description: block("BSc in Information Technology. Software engineering and web development front and center, with the theory to back the practice."),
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
    description: block("Graduated with Second Class Upper division. The three years that taught me to build properly."),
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
    description: block("Cloud fundamentals and the AWS services that matter. Credential verified on Credly."),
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
    description: block("Advanced React concepts, hooks, and state management — the framework parts nobody teaches you the fun way."),
    highlights: [],
    mode: "software-dev",
    order: 5,
  },
];

/* ── 07 · EXPERIENCE ──────────────────────────────────────────── */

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
      "Cut data retrieval time by 60% through better queries and caching",
      "Created UI/UX designs for 8+ projects that lifted user engagement by 25%",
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
    description: block("Built and maintained frontend interfaces in Angular, React, and whatever CMS the client preferred that week."),
    highlights: [
      "Developed responsive interfaces tuned for performance and accessibility",
      "Implemented SEO best practices that moved client sites up the rankings",
      "Shipped production-ready software alongside cross-functional teams",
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
    description: block("Mentored students through software engineering principles and guided them through real, working projects."),
    highlights: [
      "Mentored 50+ students in software engineering, lifting pass rates by 25%",
      "Led code reviews and gave hands-on guidance on React, Node.js, and database design",
      "Helped build the curriculum for frontend and backend programming courses",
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
    description: block("Taught basic graphic design principles to young learners using the industry-standard tools."),
    highlights: [
      "Taught 30+ children graphic design fundamentals with Adobe Creative Suite",
      "Built educational materials that kept student retention at 40%",
      "Guided hands-on design projects and gave feedback that actually landed",
    ],
    mode: "graphic-design",
    order: 4,
    links: [],
  },
];

/* ── 08 · PROJECTS ────────────────────────────────────────────── */

export const projects: Project[] = [
  // ── Software Development ──
  {
    _id: "proj-portfolio-v2",
    title: "Personal Portfolio Website",
    slug: { current: "personal-portfolio-website" },
    description: "The site you're looking at. A brutalist portfolio built with React 19, TypeScript, and Tailwind CSS v4 — type and space only, no cards, no gradients. Responses that respect reduced motion.",
    shortDescription: "This site — a brutalist portfolio in React 19 and TypeScript",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    ],
    technologies: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite", "Motion"],
    liveUrl: "https://quayedna-portfolio.vercel.app",
    githubUrl: "https://github.com/QuayeDNA/myportfolio",
    orientation: "landscape",
    year: "2024",
    status: "completed",
    featured: true,
    order: 1,
  },
  {
    _id: "proj-elms",
    title: "ELMS — Exams Logistic Management System",
    slug: { current: "elms-exams-logistic-management-system" },
    description: "ELMS handles the chaos of exam season. Real-time scheduling, automated notifications, incident reporting, and resource allocation for institutions that need to run an exam period without losing their minds.",
    shortDescription: "Exam logistics management without the spreadsheet chaos",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Node.js", "Firebase", "TypeScript", "Material-UI", "Express.js"],
    githubUrl: "https://github.com/QuayeDNA/ELMS_WORKSPACE",
    orientation: "landscape",
    year: "2024",
    status: "in-progress",
    featured: true,
    order: 2,
  },
  {
    _id: "proj-ecommerce",
    title: "Mobile Data E-commerce Platform",
    slug: { current: "mobile-data-ecommerce-platform" },
    description: "An e-commerce platform for trading mobile data. Admin panel for agents, real-time pricing, transaction management, and performance tracking — built to make buying and selling data feel effortless.",
    shortDescription: "E-commerce platform for buying and selling mobile data",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    liveUrl: "https://brytelinks.com/home",
    githubUrl: "https://github.com/QuayeDNA/saas-ecommerce",
    orientation: "landscape",
    year: "2025",
    status: "in-progress",
    featured: true,
    order: 3,
  },
  {
    _id: "proj-counseling",
    title: "Guidance & Counseling Platform",
    slug: { current: "guidance-counseling-platform" },
    description: "A platform that connects people with professional counselors. Counselor matching, appointment scheduling, secure video calls, session notes, and progress tracking — designed with the care the subject demands.",
    shortDescription: "Connecting people with professional counselors",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Headless UI", "Video SDK", "REST API"],
    githubUrl: "https://github.com/QuayeDNA/CyberGuidance",
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 4,
  },
  {
    _id: "proj-digital-card",
    title: "Digital Business Card Generator",
    slug: { current: "digital-business-card-generator" },
    description: "Create, manage, and share digital business cards. Customizable templates, QR code generation, contact sharing, and analytics — because your card shouldn't end up in a drawer.",
    shortDescription: "Digital business cards that don't die in a drawer",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Java", "PostgreSQL", "QR Code API"],
    githubUrl: "https://github.com/QuayeDNA/e-business-card",
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 5,
  },
  {
    _id: "proj-finlit",
    title: "Financial Literacy Mobile App",
    slug: { current: "financial-literacy-mobile-app" },
    description: "A mobile app that makes financial literacy genuinely accessible. Interactive lessons, budget tracking, investment guidance, and goal setting — money stuff explained like a friend, not a bank.",
    shortDescription: "Financial literacy that reads like a friend, not a bank",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=800&fit=crop",
    ],
    technologies: ["Kotlin", "Android Studio", "Firebase", "Material Design"],
    githubUrl: "https://github.com/QuayeDNA/Financial-Litracy-App",
    orientation: "portrait",
    year: "2024",
    status: "in-progress",
    order: 6,
  },
  // ── UI/UX & Design ──
  {
    _id: "proj-coffee-shop",
    title: "Mobile Coffee Shop UI Design",
    slug: { current: "mobile-coffee-shop-ui-design" },
    description: "A UI/UX design for a coffee shop discovery app. Location-based discovery, menu browsing, ordering, loyalty rewards, and social features — warm, inviting, and built for coffee people.",
    shortDescription: "A warm UI for finding the next great coffee shop",
    mode: "graphic-design",
    category: "design",
    images: [
      "/assets/projects/javagem-coffee-shop-design.png",
      "/assets/projects/Mockup.png",
      "/assets/projects/screen-preview.png",
    ],
    technologies: ["Figma", "Adobe XD", "Principle"],
    orientation: "portrait",
    year: "2024",
    status: "completed",
    featured: true,
    order: 7,
  },
  {
    _id: "proj-vector-art",
    title: "Nature-Inspired Vector Art Collection",
    slug: { current: "nature-inspired-vector-art-collection" },
    description: "Vector art drawn from natural landscapes and wildlife. Clean lines, vibrant color, and scalable design built for anywhere it needs to live — web, print, or branding.",
    shortDescription: "Vector art borrowed from the natural world",
    mode: "graphic-design",
    category: "design",
    images: [
      "/assets/projects/nature-1.jpg",
      "/assets/projects/nature-2.jpg",
      "/assets/projects/nature-3.jpg",
      "/assets/projects/nature-4.jpg",
      "/assets/projects/nature-5.jpg",
      "/assets/projects/nature-6.jpg",
    ],
    technologies: ["Inkscape", "Adobe Illustrator", "Vector Graphics"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 8,
  },
  {
    _id: "proj-food-flyer",
    title: "Food Restaurant Flyer Design",
    slug: { current: "food-restaurant-flyer-design" },
    description: "A flyer that makes a restaurant impossible to walk past. Bold typography, menu highlights, offers, and imagery doing the hungry work of selling the food.",
    shortDescription: "A flyer that sells the food at a glance",
    mode: "graphic-design",
    category: "design",
    images: [
      "/assets/projects/food-flyer-1.jpg",
      "/assets/projects/food-flyer-2.jpg",
      "/assets/projects/food-flyer-3.jpg",
    ],
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
    orientation: "portrait",
    year: "2024",
    status: "completed",
    order: 9,
  },
  {
    _id: "proj-event-poster",
    title: "Music Festival Poster Design",
    slug: { current: "music-festival-poster-design" },
    description: "A festival poster built on bold type, loud color, and dynamic layout. It catches the energy of live music and keeps the brand readable in the middle of it all.",
    shortDescription: "A loud poster that keeps the brand readable",
    mode: "graphic-design",
    category: "design",
    images: ["/assets/projects/event-poster.jpg"],
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Typography"],
    orientation: "portrait",
    year: "2024",
    status: "completed",
    order: 10,
  },
  {
    _id: "proj-digital-art",
    title: "Digital Art Composition",
    slug: { current: "digital-art-composition" },
    description: "A digital art composition fusing photographic elements, digital painting, and compositing — technology and nature colliding on one canvas.",
    shortDescription: "Where technology and nature collide",
    mode: "graphic-design",
    category: "design",
    images: [
      "/assets/projects/digital-art-1.jpg",
      "/assets/projects/digital-art-2.jpg",
      "/assets/projects/digital-art-3.jpg",
      "/assets/projects/digital-art-4.jpg",
    ],
    technologies: ["Adobe Photoshop", "Digital Painting", "Photo Manipulation"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 11,
  },
  {
    _id: "proj-restaurant-branding",
    title: "Restaurant Brand Identity",
    slug: { current: "restaurant-brand-identity" },
    description: "A complete brand identity for a restaurant chain. Logo, guidelines, menu, packaging, and marketing materials — one cohesive voice across every touchpoint.",
    shortDescription: "One brand voice across every touchpoint",
    mode: "graphic-design",
    category: "design",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
    ],
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "InDesign"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 12,
  },
  {
    _id: "proj-social-campaign",
    title: "Social Media Campaign",
    slug: { current: "social-media-campaign" },
    description: "Design assets for a full social media campaign. Instagram posts, Stories, Facebook covers, and promo materials holding one consistent visual language across every platform.",
    shortDescription: "One visual language across every social platform",
    mode: "graphic-design",
    category: "design",
    images: [
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop",
    ],
    technologies: ["Adobe Creative Suite", "Canva"],
    orientation: "square",
    year: "2024",
    status: "completed",
    order: 13,
  },
  {
    _id: "proj-dashboard-ui",
    title: "Analytics Dashboard UI Design",
    slug: { current: "analytics-dashboard-ui-design" },
    description: "An analytics dashboard that turns complex data into something you can actually read. Clean layout, intuitive visualization, and responsive design — no chart wall.",
    shortDescription: "Making complex data actually readable",
    mode: "graphic-design",
    category: "design",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    ],
    technologies: ["Figma", "Sketch", "Adobe XD"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 14,
  },
  {
    _id: "proj-app-icons",
    title: "Mobile App Icon Design Collection",
    slug: { current: "mobile-app-icon-design-collection" },
    description: "A collection of mobile app icons across productivity, entertainment, lifestyle, and business. Each one follows platform guidelines while keeping its own visual identity.",
    shortDescription: "App icons that follow the rules without going generic",
    mode: "graphic-design",
    category: "design",
    images: [
      "/assets/projects/icon-collection.jpg",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=600&fit=crop",
    ],
    technologies: ["Adobe Illustrator", "Sketch", "Icon Design"],
    orientation: "square",
    year: "2024",
    status: "completed",
    order: 15,
  },
  // ── Game Development ──
  {
    _id: "proj-unity-prefabs",
    title: "Unity Prefabs Library",
    slug: { current: "unity-prefabs-library" },
    description: "A library of reusable Unity prefabs for just about any game genre. Character controllers, environmental objects, UI components, particle systems — documented, optimized, and ready to drop in.",
    shortDescription: "Reusable Unity prefabs for any genre",
    mode: "game-dev",
    category: "game",
    images: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=600&fit=crop",
    ],
    technologies: ["Unity", "C#", "Blender", "3D Modeling"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
    featured: true,
    order: 16,
  },
  {
    _id: "proj-colonial-roguelike",
    title: "Colonial Africa Roguelike",
    slug: { current: "colonial-africa-roguelike" },
    description: "A roguelike set in colonial Africa. Procedurally generated levels, turn-based combat, and narratives rooted in history the games industry rarely touches. Currently in concept and prototyping.",
    shortDescription: "A roguelike built on history games ignore",
    mode: "game-dev",
    category: "game",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
    ],
    technologies: ["Unity", "C#", "Procedural Generation", "Game Design"],
    orientation: "landscape",
    year: "2025",
    status: "concept",
    order: 17,
  },
  // ── Academic Projects ──
  {
    _id: "proj-campus-guide",
    title: "Campus Guide Mobile App",
    slug: { current: "campus-guide-mobile-app" },
    description: "A React Native app for navigating university campuses. Interactive maps, building info, event schedules, real-time location, and a campus services directory — so you never walk into the wrong building again.",
    shortDescription: "Never walk into the wrong building again",
    mode: "software-dev",
    category: "academic",
    images: [
      "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=800&fit=crop",
    ],
    technologies: ["React Native", "JavaScript", "Maps API", "Firebase"],
    githubUrl: "https://github.com/QuayeDNA/CampusGuide",
    orientation: "portrait",
    year: "2024",
    status: "completed",
    featured: true,
    order: 18,
  },
  {
    _id: "proj-classroom-booking",
    title: "Classroom Booking Management System",
    slug: { current: "classroom-booking-management-system" },
    description: "A full-stack system for managing classroom reservations. Real-time availability, booking management, auth, and conflict resolution — no more double-booked lecture halls.",
    shortDescription: "No more double-booked lecture halls",
    mode: "software-dev",
    category: "academic",
    images: [
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Express.js", "SQLite", "Node.js"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
    order: 19,
  },
  {
    _id: "proj-shebre",
    title: "Shebre Cultural Music and Dance Group",
    slug: { current: "shebre" },
    description: "A website for the cultural music and dance group based in Accra, Ghana",
    shortDescription: "Cultural music and dance group",
    mode: "software-dev",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Next.js"],
    liveUrl: "https://shebre.org",
    githubUrl: "https://github.com/QuayeDNA/shebre",
    orientation: "",
    year: "2026",
    status: "completed",
    featured: true,
    order: 0,
  }
];

/* ── 09 · SKILLS ──────────────────────────────────────────────── */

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

/* ── 10 · BLOG POSTS ──────────────────────────────────────────── */

export const blogPosts: BlogPost[] = [
  {
    id: "getting-started-with-react",
    title: "Getting Started with React: A Beginner's Guide",
    slug: "getting-started-with-react",
    date: "2024-09-10",
    excerpt:
      "The fundamentals of React, walked through by building your first component.",
    content: `# Getting Started with React: A Beginner's Guide

React is a powerful JavaScript library for building user interfaces. In this post, we'll explore the basics and get you started with your first React application.

## What is React?

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components."

## Setting Up Your Environment

First, make sure you have Node.js installed. Then, create a new React app:

\`\`\`bash
npx create-react-app my-first-app
cd my-first-app
npm start
\`\`\`

## Your First Component

Here's a simple React component:

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
\`\`\`

This is just the beginning. React has much more to offer!
`,
    tags: ["React", "JavaScript", "Frontend"],
    readTime: "5 min read",
    mode: "software-dev",
  },
  {
    id: "ui-ux-design-principles",
    title: "Essential UI/UX Design Principles for Developers",
    slug: "ui-ux-design-principles",
    date: "2024-09-05",
    excerpt:
      "The design principles every developer should steal for better user experiences.",
    content: `# Essential UI/UX Design Principles for Developers

As developers, understanding UI/UX principles can significantly improve the quality of our applications. Let's explore some fundamental concepts.

## 1. Hierarchy and Visual Weight

Use size, color, and typography to guide users' attention to the most important elements first.

## 2. Consistency

Maintain consistent patterns throughout your application to reduce cognitive load.

## 3. Feedback

Always provide clear feedback for user actions, whether it's a button click or form submission.

## 4. Accessibility

Design with accessibility in mind from the start, not as an afterthought.

Remember, good design is invisible. When done right, users don't notice the design - they just enjoy using the product.
`,
    tags: ["UI/UX", "Design", "Accessibility"],
    readTime: "7 min read",
    mode: "graphic-design",
  },
  {
    id: "game-development-with-unity",
    title: "Building Your First Game with Unity",
    slug: "game-development-with-unity",
    date: "2024-08-30",
    excerpt:
      "Step into game development with Unity and ship your first interactive game.",
    content: `# Building Your First Game with Unity

Unity is a powerful game development platform that makes it easy to create games for multiple platforms. Let's build something simple together.

## Getting Started

1. Download and install Unity Hub
2. Create a new 3D project
3. Explore the Unity Editor interface

## Creating Your First Scene

- Add a plane for the ground
- Add a sphere as your player character
- Add basic movement with C# scripts

## Adding Interactivity

Learn about:
- Physics components
- Collision detection
- Input handling
- Basic AI for enemies

Game development is incredibly rewarding. Start small, experiment often, and most importantly - have fun!
`,
    tags: ["Unity", "Game Development", "C#"],
    readTime: "10 min read",
    mode: "game-dev",
  },
];

/* ── 11 · RESUME ──────────────────────────────────────────────── */

export const resumeData: ResumeData = {
  contact: {
    name: "QUAYE DAVID NII AYITEY",
    title: "Full-Stack Developer & UI/UX Designer",
    location: "Greater Accra, Ghana",
    phone: "+233 59 207 8372",
    email: "quayedavid245@gmail.com",
    github: "github.com/QuayeDNA",
    linkedin: "linkedin.com/in/quayedna",
    profileImage: "/assets/profile.png",
  },
  summary:
    "I build software for a living and games for fun. Three-plus years shipping responsive web applications in React, Angular, and Node.js from Accra, Ghana, while finishing a degree in Information Technology. AWS-certified, React Native curious, and fluent in the messy middle between design and code. I've shipped 10+ projects serving 500+ users, cut data retrieval times by 60%, and raised engagement by designing with the user in the room instead of on a slide.",
  skills: [
    {
      title: "Frontend Technologies",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ FE ]"),
      skills: [
        "React.js, Angular, Vue.js",
        "TypeScript, JavaScript (ES6+)",
        "React Native, Expo",
        "HTML5, CSS3, SASS",
        "Responsive Design, Mobile-First Development",
      ],
    },
    {
      title: "Backend & Databases",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ BE ]"),
      skills: [
        "Node.js, Express.js",
        "RESTful APIs, GraphQL",
        "MongoDB, MySQL, PostgreSQL",
        "Firebase, Supabase",
        "Java, C# (Unity)",
      ],
    },
    {
      title: "UI/UX & Design Tools",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ UX ]"),
      skills: [
        "Figma, Adobe XD, Sketch",
        "Adobe Photoshop, Illustrator",
        "Inkscape, Canva",
        "Prototyping, Wireframing",
        "User Research, Usability Testing",
      ],
    },
    {
      title: "Development Tools & Frameworks",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ DV ]"),
      skills: [
        "Vite, Webpack, Tailwind CSS",
        "Git, GitHub, GitLab",
        "Docker, CI/CD Pipelines",
        "Jest, Cypress Testing",
        "Agile, Scrum Methodologies",
      ],
    },
    {
      title: "Cloud & Content Management",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ CC ]"),
      skills: [
        "AWS (Certified Cloud Practitioner)",
        "Vercel, Netlify Deployment, Render",
        "WordPress, Contentful, Sanity",
        "Strapi, Headless CMS",
        "SEO Optimization, Analytics",
      ],
    },
  ],
  experience: [
    {
      title: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Ghana (Remote)",
      duration: "2025 - Present",
      responsibilities: [
        "Built 10+ responsive web applications in React and Angular serving 500+ users",
        "Shipped the Campus Guide mobile app in React Native for TTU",
        "Improved application performance by 40% through optimization and refactoring",
        "Designed RESTful APIs and databases, cutting data retrieval time by 60%",
        "Designed UI/UX for 8+ projects, lifting engagement by 25%",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Amalitech Ghana",
      location: "Takoradi, Ghana",
      duration: "2024 - 2025",
      responsibilities: [
        "Worked on the front end in Angular, React, and a variety of CMS tools",
        "Developed responsive interfaces and optimized web apps for performance",
        "Implemented accessibility and SEO best practices across client sites",
        "Shipped solid sites together with cross-functional teams",
      ],
    },
    {
      title: "Teaching Assistant, Software Engineering",
      company: "IPMC",
      location: "Accra, Ghana",
      duration: "2022 - 2023",
      responsibilities: [
        "Mentored 50+ students in software engineering, lifting pass rates by 25%",
        "Guided students through frontend and backend development concepts",
        "Graded assignments and led code reviews on programming projects",
        "Helped shape the curriculum for React and Node.js courses",
      ],
    },
    {
      title: "Graphic Design Teaching Assistant",
      company: "Kids Seminar Program",
      location: "Accra, Ghana",
      duration: "2021 - 2022",
      responsibilities: [
        "Taught 30+ children basic graphic design principles with Adobe Creative Suite",
        "Made learning materials that bumped student retention by 40%",
        "Oversaw design projects and gave feedback that stuck",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Takoradi Technical University (TTU)",
      duration: "2024 - 2025",
      status: "In Progress (Final Year)",
    },
    {
      degree: "Higher National Diploma in Information Technology",
      institution: "Takoradi Technical University (TTU)",
      duration: "2021 - 2024",
      grade: "Second Class Upper (GPA: 3.4/4.0)",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2025",
      description: "Credential verified on Credly.",
    },
    {
      name: "Python Essentials",
      issuer: "Cisco Networking Academy",
      year: "2024",
      description: "Practical problem-solving and programming fundamentals in Python",
    },
    {
      name: "IBM Project Management Certification",
      issuer: "IBM Skill Build Course",
      year: "2025",
      description: "Project management fundamentals from the team that wrote the book",
    },
    {
      name: "React Developer Certification",
      issuer: "FreeCodeCamp",
      year: "2023",
      description: "Advanced React, hooks, and state management",
    },
  ],
  additional: {
    languages: ["English (Native/Fluent)"],
    interests: [
      "UI/UX design and user experience optimization",
      "Open-source contributions and community building",
      "Game development with Unity and Godot engines",
      "Mobile app development and cross-platform solutions",
    ],
    tools: [
      "Git/GitHub",
      "Figma/Adobe XD",
      "Jira/Confluence",
      "Docker",
      "Postman",
    ],
  },
};

/* ── 12 · HELPERS ─────────────────────────────────────────────── */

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
  return blogPosts.find((b) => b.slug === slug);
}

export * from "../types/resume";