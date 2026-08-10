import type { Project } from "../../types";

export const graphicDesignProjects: Project[] = [
  {
    _id: "proj-coffee-shop",
    title: "Mobile Coffee Shop UI Design",
    slug: { current: "mobile-coffee-shop-ui-design" },
    tagline: "Warm, inviting, built for coffee people",
    description:
      "A UI/UX design for a coffee shop discovery app. Location-based discovery, menu browsing, ordering, loyalty rewards, and social features — warm, inviting, and built for coffee people.",
    shortDescription: "A warm UI for finding the next great coffee shop",
    mode: "graphic-design",
    category: "design",
    role: "UI/UX designer",
    client: "Self-initiated concept",
    year: "2024",
    duration: "2 weeks",
    status: "completed",
    featured: true,
    order: 7,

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
      "Coffee-shop discovery apps default to generic food-delivery chrome — grids of thumbnails, no atmosphere, nothing that feels like the thing it's selling.",
    solution:
      "A warmer visual language built around close-up product photography, a terracotta accent, and typography with room to breathe, so the interface itself feels like a place you'd want to sit down in.",
    highlights: [
      "Designed a full discovery-to-checkout flow across 14 screens",
      "Built a loyalty rewards system with progress states and redemption flow",
      "Established a reusable component library for the rest of the concept",
    ],

    relatedSlugs: ["restaurant-brand-identity", "music-festival-poster-design"],
  },

  // ...the remaining graphic-design projects (vector art, food flyer, event
  // poster, digital art, restaurant branding, social campaign, dashboard UI,
  // app icons) move here unchanged from data.ts — same incremental approach
  // as software-dev.ts.
];