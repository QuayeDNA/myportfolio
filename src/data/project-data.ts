interface ProjectCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  images: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  orientation: string;
  year: string;
  status: string;
  featured?: boolean;
}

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

export const projects: Project[] = [
  // Software Development Projects
  {
    id: "portfolio-v2",
    title: "Personal Portfolio Website",
    description:
      "A modern, responsive portfolio website built with React 19, TypeScript, and Tailwind CSS v4. Features include responsive design, smooth animations, 3D globe visualization, command palette, lazy loading, and optimized performance. The site showcases my work, skills, and experience in an interactive and visually appealing way with structured data for SEO.",
    shortDescription: "Modern portfolio website with React 19 and TypeScript",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    ],
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "Three.js",
      "Lucide React",
    ],
    liveUrl: "https://quayedna-portfolio.vercel.app",
    githubUrl: "https://github.com/QuayeDNA/myportfolio",
    orientation: "landscape",
    year: "2024",
    status: "completed",
    featured: true,
  },
  {
    id: "elms-examination-system",
    title: "ELMS - Exams Logistic Management System",
    description:
      "A comprehensive platform for managing examination logistics, featuring real-time scheduling, automated notifications, and secure data handling. Built with React, Node.js, and Firebase. Currently in active development with focus on exam scheduling, incident reporting, real-time monitoring, resource allocation, and detailed analytics for educational institutions.",
    shortDescription: "Comprehensive examination logistics management platform",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    ],
    technologies: [
      "React",
      "Node.js",
      "Firebase",
      "TypeScript",
      "Material-UI",
      "Express.js",
    ],
    githubUrl: "https://github.com/QuayeDNA/ELMS_WORKSPACE",
    orientation: "landscape",
    year: "2024",
    status: "in-progress",
    featured: true,
  },
  {
    id: "ecommerce-mobile-data",
    title: "Mobile Data E-commerce Platform",
    description:
      "A comprehensive e-commerce platform designed for mobile data trading at affordable costs. Features admin management for agents, user-friendly interface for buying and selling mobile data, real-time pricing, transaction management, and agent performance tracking. Built with intuitive design prioritizing user experience and operational efficiency.",
    shortDescription:
      "E-commerce platform for mobile data trading with admin management",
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
  },
  {
    id: "guidance-counseling-app",
    title: "Guidance & Counseling Platform",
    description:
      "A comprehensive platform connecting users with professional counselors for personalized counseling sessions. Features include counselor matching, appointment scheduling, secure video calls, session notes, progress tracking, and resource library. Designed with utmost focus on user experience and intuitive interaction patterns to ensure comfortable and accessible mental health support.",
    shortDescription:
      "Platform for connecting users with professional counselors",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Headless UI", "Video SDK", "REST API"],
    liveUrl: "https://counseling-platform.example.com",
    githubUrl: "https://github.com/QuayeDNA/CyberGuidance",
    orientation: "landscape",
    year: "2024",
    status: "completed",
  },
  {
    id: "digital-business-card",
    title: "Digital Business Card Generator",
    description:
      "A modern solution for creating, managing, and sharing digital business cards. Features include customizable templates, QR code generation, contact sharing, analytics tracking, team management, and integration with popular CRM systems. Enables easy networking and professional contact management in the digital age.",
    shortDescription:
      "Platform for creating and sharing digital business cards",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Java", "PostgreSQL", "QR Code API"],
    liveUrl: "https://digital-cards.example.com",
    githubUrl: "https://github.com/QuayeDNA/e-business-card",
    orientation: "landscape",
    year: "2024",
    status: "completed",
  },
  {
    id: "financial-literacy-app",
    title: "Financial Literacy Mobile App",
    description:
      "A comprehensive mobile application designed to improve financial literacy through interactive lessons, budget tracking, investment guidance, and financial goal setting. Features include educational modules, expense tracking, savings challenges, and personalized financial advice. Built to make financial education accessible and engaging for users of all backgrounds.",
    shortDescription:
      "Mobile app for financial education and budget management",
    category: "software",
    images: [
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=800&fit=crop",
    ],
    technologies: ["Kotlin", "Android Studio", "Firebase", "Material Design"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.example.finlit",
    githubUrl: "https://github.com/QuayeDNA/Financial-Litracy-App",
    orientation: "portrait",
    year: "2024",
    status: "in-progress",
  },

  // Design Projects
  {
    id: "coffee-shop-mobile-ui",
    title: "Mobile Coffee Shop UI Design",
    description:
      "A comprehensive UI/UX design for a mobile coffee shop application built for coffee lovers to discover cozy coffee shops around them. Features include location-based coffee shop discovery, menu browsing, order placement, loyalty rewards, and social features for coffee enthusiasts. Designed with warm, inviting colors and intuitive navigation to enhance the coffee discovery experience.",
    shortDescription: "Mobile app UI for discovering local coffee shops",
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
  },
  {
    id: "vector-art-nature",
    title: "Nature-Inspired Vector Art Collection",
    description:
      "A stunning collection of vector art pieces inspired by natural landscapes and wildlife. Created using advanced vector techniques, the artwork features clean lines, vibrant colors, and scalable designs perfect for various applications including web design, print media, and branding. Each piece tells a story of environmental beauty and conservation.",
    shortDescription: "Creative vector art collection inspired by nature",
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
  },
  {
    id: "food-flyer-branding",
    title: "Food Restaurant Flyer Design",
    description:
      "A vibrant and enticing flyer design for a food restaurant, showcasing the menu items, special offers, and inviting atmosphere. The design incorporates mouth-watering imagery, bold typography, and a color palette that reflects the restaurant's branding.",
    shortDescription: "Vibrant flyer design for food restaurant promotion",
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
  },
  {
    id: "event-poster-design",
    title: "Music Festival Poster Design",
    description:
      "Eye-catching poster design for a major music festival featuring bold typography, vibrant color schemes, and dynamic layouts. The design captures the energy and excitement of live music while maintaining readability and brand consistency. Created for both print and digital applications with multiple size variations.",
    shortDescription: "Bold and vibrant music festival promotional poster",
    category: "design",
    images: ["/assets/projects/event-poster.jpg"],
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Typography"],
    orientation: "portrait",
    year: "2024",
    status: "completed",
  },
  {
    id: "photoshop-composition",
    title: "Digital Art Composition",
    description:
      "A complex digital art composition created in Photoshop, combining multiple photographic elements, digital painting techniques, and advanced compositing. The piece explores themes of technology and nature fusion, featuring intricate layer work, custom brushes, and professional photo manipulation techniques.",
    shortDescription:
      "Advanced Photoshop composition blending technology and nature",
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
  },
  {
    id: "restaurant-branding",
    title: "Restaurant Brand Identity",
    description:
      "Complete brand identity design for a modern restaurant chain. Includes logo design, brand guidelines, menu design, packaging, and marketing materials. Created a cohesive visual identity that reflects the restaurant's values and target audience.",
    shortDescription: "Complete brand identity for restaurant chain",
    category: "design",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
    ],
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "InDesign"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
  },
  {
    id: "social-media-designs",
    title: "Social Media Campaign",
    description:
      "Design assets for a comprehensive social media campaign including Instagram posts, Stories, Facebook covers, and promotional materials. Consistent visual language across all platforms.",
    shortDescription: "Social media campaign design assets",
    category: "design",
    images: [
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop",
    ],
    technologies: ["Adobe Creative Suite", "Canva"],
    orientation: "square",
    year: "2024",
    status: "completed",
  },
  {
    id: "web-ui-dashboard",
    title: "Analytics Dashboard UI Design",
    description:
      "Modern dashboard interface design for business analytics platform. Features clean layouts, intuitive data visualization, responsive design principles, and user-friendly navigation. Designed to help users understand complex data through clear visual hierarchy and interactive elements.",
    shortDescription: "Clean and modern analytics dashboard interface",
    category: "design",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    ],
    technologies: ["Figma", "Sketch", "Adobe XD"],
    orientation: "landscape",
    year: "2024",
    status: "completed",
  },
  {
    id: "mobile-app-icons",
    title: "Mobile App Icon Design Collection",
    description:
      "A comprehensive collection of mobile app icons designed for various categories including productivity, entertainment, lifestyle, and business apps. Each icon follows platform guidelines while maintaining unique visual identity and brand recognition.",
    shortDescription: "Professional mobile app icon design collection",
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
  },

  // Game Development Projects
  {
    id: "unity-prefabs-collection",
    title: "Unity Prefabs Library",
    description:
      "A comprehensive collection of reusable Unity prefabs designed for various game genres. Includes character controllers, environmental objects, UI components, particle systems, and interactive elements. Each prefab is optimized for performance and includes detailed documentation for easy integration into any Unity project.",
    shortDescription: "Reusable Unity prefabs for game development",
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
  },
  {
    id: "colonial-africa-roguelike",
    title: "Colonial Africa Roguelike Game",
    description:
      "An ambitious roguelike game set in a colonial African setting, currently in the ideation and planning stage. The game will feature procedurally generated levels, turn-based combat, historical narratives, and cultural authenticity. Focus on telling African stories through interactive gameplay while respecting historical context and cultural sensitivity.",
    shortDescription:
      "Roguelike game with colonial African setting and cultural narratives",
    category: "game",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
    ],
    technologies: ["Unity", "C#", "Procedural Generation", "Game Design"],
    orientation: "landscape",
    year: "2025",
    status: "concept",
  },

  // Academic Projects
  {
    id: "campus-guide-mobile",
    title: "Campus Guide Mobile App",
    description:
      "A comprehensive mobile application developed using React Native to help students and visitors navigate university campuses efficiently. Features include interactive maps, building information, event schedules, real-time location tracking, and campus services directory. Designed with intuitive navigation and accessibility in mind.",
    shortDescription: "React Native app for university campus navigation",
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
  },
  {
    id: "classroom-booking-system",
    title: "Classroom Booking Management System",
    description:
      "A full-stack web application for managing classroom reservations and scheduling. Built with React frontend, Express.js backend, and SQLite database. Features include real-time availability checking, booking management, user authentication, conflict resolution, and administrative controls for educational institutions.",
    shortDescription: "Full-stack classroom reservation and scheduling system",
    category: "academic",
    images: [
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    ],
    technologies: ["React", "Express.js", "SQLite", "Node.js"],
    liveUrl: "https://classroom-booking.example.com",
    orientation: "landscape",
    year: "2024",
    status: "completed",
  },
  {
    id: "examination-logistics-system",
    title: "Examination Logistics & Incident Management System",
    description:
      "A comprehensive cross-platform system for managing examination logistics and handling incidents during exams. Built with Electron for desktop, React Native for mobile, Express.js for backend, and PostgreSQL for data management. Features include exam scheduling, incident reporting, real-time monitoring, resource allocation, and detailed analytics.",
    shortDescription:
      "Cross-platform exam management and incident handling system",
    category: "academic",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
    ],
    technologies: ["Electron", "React Native", "Express.js", "PostgreSQL"],
    githubUrl: "https://github.com/QuayeDNA/ELMS_WORKSPACE",
    orientation: "landscape",
    year: "2024",
    status: "completed",
    featured: true,
  },
];