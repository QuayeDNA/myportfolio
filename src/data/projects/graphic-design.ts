import type { Project } from "../../types";

export const graphicDesignProjects: Project[] = [
  {
    _id: "proj-coffee-shop",
    title: "Mobile Coffee Shop UI Design",
    slug: { current: "mobile-coffee-shop-ui-design" },
    tagline: "Warm, inviting, built for coffee people",
    description:
      "A UI/UX design for a coffee shop discovery app. Location-based discovery, menu browsing, ordering, loyalty rewards, and social features, all warm, inviting, and built for coffee people.",
    shortDescription: "A warm UI for finding the next great coffee shop",
    mode: "graphic-design",
    category: "design",
    role: "UI/UX designer",
    client: "Self-initiated concept",
    year: "2024",
    duration: "2 weeks",
    status: "completed",
    featured: true,
    order: 13,

    previewImage: "/assets/projects/javagem-coffee-shop-design.png",
    images: [
      "/assets/projects/javagem-coffee-shop-design.png",
      "/assets/projects/Mockup.png",
      "/assets/projects/screen-preview.png",
    ],
    orientation: "portrait",

    technologies: ["Figma", "Adobe XD", "Principle"],
    platform: ["Mobile"],

    links: [{ label: "View on Figma", url: "https://figma.com", kind: "design-file" }],

    problem:
      "Coffee-shop discovery apps default to generic food-delivery chrome: grids of thumbnails, no atmosphere, nothing that feels like the thing it's selling.",
    solution:
      "A warmer visual language built around close-up product photography, a terracotta accent, and typography with room to breathe, so the interface itself feels like a place you'd want to sit down in.",
    highlights: [
      "Designed a full discovery-to-checkout flow across 14 screens",
      "Built a loyalty rewards system with progress states and redemption flow",
      "Established a reusable component library for the rest of the concept",
    ],

    relatedSlugs: ["restaurant-brand-identity", "music-festival-poster-design"],
  },

  {
    _id: "proj-vector-art-nature",
    title: "Nature-Inspired Vector Art Collection",
    slug: { current: "nature-inspired-vector-art-collection" },
    tagline: "Clean lines from the natural world",
    description:
      "A collection of vector art inspired by natural landscapes and wildlife, with clean lines, vibrant colors, and scalable designs for web, print, and branding. Each piece tells a story of environmental beauty and conservation.",
    shortDescription: "Creative vector art collection inspired by nature",
    mode: "graphic-design",
    category: "design",
    role: "Graphic designer",
    client: "Self-initiated",
    year: "2024",
    status: "completed",
    order: 14,

    images: [
      "/assets/projects/nature-1.jpg",
      "/assets/projects/nature-2.jpg",
      "/assets/projects/nature-3.jpg",
      "/assets/projects/nature-4.jpg",
      "/assets/projects/nature-5.jpg",
      "/assets/projects/nature-6.jpg",
    ],
    orientation: "landscape",

    technologies: ["Inkscape", "Adobe Illustrator", "Vector Graphics"],
    platform: ["Print", "Web"],
  },

  {
    _id: "proj-food-flyer",
    title: "Food Restaurant Flyer Design",
    slug: { current: "food-restaurant-flyer-design" },
    tagline: "Appetite by typography",
    description:
      "A vibrant and enticing flyer design for a food restaurant, with menu highlights, special offers, and an inviting atmosphere, carried by mouth-watering imagery, bold typography, and the restaurant's color palette.",
    shortDescription: "Vibrant flyer design for food restaurant promotion",
    mode: "graphic-design",
    category: "design",
    role: "Graphic designer",
    client: "Restaurant client",
    year: "2024",
    status: "completed",
    order: 15,

    images: [
      "/assets/projects/food-flyer-1.jpg",
      "/assets/projects/food-flyer-2.jpg",
      "/assets/projects/food-flyer-3.jpg",
    ],
    orientation: "portrait",

    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
    platform: ["Print"],
  },

  {
    _id: "proj-music-festival-poster",
    title: "Music Festival Poster Design",
    slug: { current: "music-festival-poster-design" },
    tagline: "Bold type, big sound",
    description:
      "An eye-catching poster for a major music festival, with bold typography, vibrant color, and dynamic layouts that capture live-music energy while keeping readability and brand consistency across print and digital sizes.",
    shortDescription: "Bold and vibrant music festival promotional poster",
    mode: "graphic-design",
    category: "design",
    role: "Graphic designer",
    client: "Festival client",
    year: "2024",
    status: "completed",
    order: 16,

    images: ["/assets/projects/event-poster.jpg"],
    orientation: "portrait",

    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Typography"],
    platform: ["Print", "Digital"],
  },

  {
    _id: "proj-digital-art",
    title: "Digital Art Composition",
    slug: { current: "digital-art-composition" },
    tagline: "Technology and nature, composited",
    description:
      "A complex Photoshop composition combining photographic elements, digital painting, and advanced compositing. Explores the fusion of technology and nature through intricate layer work and custom brushes.",
    shortDescription: "Advanced Photoshop composition blending technology and nature",
    mode: "graphic-design",
    category: "design",
    role: "Digital artist",
    client: "Self-initiated",
    year: "2024",
    status: "completed",
    order: 17,

    images: [
      "/assets/projects/digital-art-1.jpg",
      "/assets/projects/digital-art-2.jpg",
      "/assets/projects/digital-art-3.jpg",
      "/assets/projects/digital-art-4.jpg",
    ],
    orientation: "landscape",

    technologies: ["Adobe Photoshop", "Digital Painting", "Photo Manipulation"],
    platform: ["Digital"],
  },

  {
    _id: "proj-restaurant-branding",
    title: "Restaurant Brand Identity",
    slug: { current: "restaurant-brand-identity" },
    tagline: "A cohesive identity, course by course",
    description:
      "Complete brand identity for a modern restaurant chain: logo, brand guidelines, menu design, packaging, and marketing materials, all built as one cohesive visual system that reflects the restaurant's values and audience.",
    shortDescription: "Complete brand identity for a restaurant chain",
    mode: "graphic-design",
    category: "design",
    role: "Brand designer",
    client: "Restaurant chain",
    year: "2024",
    status: "completed",
    order: 18,

    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
    ],
    orientation: "landscape",

    technologies: ["Adobe Illustrator", "Adobe Photoshop", "InDesign"],
    platform: ["Print", "Digital"],
  },

  {
    _id: "proj-social-campaign",
    title: "Social Media Campaign",
    slug: { current: "social-media-campaign" },
    tagline: "One voice, every platform",
    description:
      "Design assets for a comprehensive social media campaign, including Instagram posts, Stories, Facebook covers, and promotional materials, held together by one consistent visual language across every platform.",
    shortDescription: "Social media campaign design assets",
    mode: "graphic-design",
    category: "design",
    role: "Graphic designer",
    client: "Campaign client",
    year: "2024",
    status: "completed",
    order: 19,

    images: [
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop",
    ],
    orientation: "square",

    technologies: ["Adobe Creative Suite", "Canva"],
    platform: ["Social"],
  },

  {
    _id: "proj-analytics-dashboard",
    title: "Analytics Dashboard UI Design",
    slug: { current: "analytics-dashboard-ui-design" },
    tagline: "Data, made legible",
    description:
      "A modern dashboard interface for a business analytics platform, with clean layouts, intuitive data visualization, responsive design, and user-friendly navigation that makes complex data understandable through clear visual hierarchy.",
    shortDescription: "Clean and modern analytics dashboard interface",
    mode: "graphic-design",
    category: "design",
    role: "UI/UX designer",
    client: "Self-initiated concept",
    year: "2024",
    status: "completed",
    order: 20,

    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    ],
    orientation: "landscape",

    technologies: ["Figma", "Sketch", "Adobe XD"],
    platform: ["Web"],
  },

  {
    _id: "proj-app-icons",
    title: "Mobile App Icon Design Collection",
    slug: { current: "mobile-app-icon-design-collection" },
    tagline: "Recognizable at a glance",
    description:
      "A collection of mobile app icons for productivity, entertainment, lifestyle, and business categories, each following platform guidelines while keeping its own unique visual identity and brand recognition.",
    shortDescription: "Professional mobile app icon design collection",
    mode: "graphic-design",
    category: "design",
    role: "Icon designer",
    client: "Self-initiated",
    year: "2024",
    status: "completed",
    order: 21,

    images: [
      "/assets/projects/icon-collection.jpg",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=600&fit=crop",
    ],
    orientation: "square",

    technologies: ["Adobe Illustrator", "Sketch", "Icon Design"],
    platform: ["Mobile"],
  },
];
