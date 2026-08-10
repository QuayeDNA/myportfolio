import type { Project } from "../../types";

export const gameDevProjects: Project[] = [
  {
    _id: "proj-colonial-roguelike",
    title: "Colonial Africa Roguelike",
    slug: { current: "colonial-africa-roguelike" },
    tagline: "A roguelike built on history games ignore",
    description:
      "A roguelike set in colonial Africa. Procedurally generated levels, turn-based combat, and narratives rooted in history the games industry rarely touches. Currently in concept and prototyping.",
    shortDescription: "A roguelike built on history games ignore",
    mode: "game-dev",
    category: "game",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2025",
    duration: "In prototyping",
    status: "concept",
    order: 17,

    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop",
    ],
    orientation: "landscape",

    technologies: ["Unity", "C#", "Procedural Generation", "Game Design"],
    platform: ["Windows", "Web (WebGL)"],

    problem:
      "Colonial-era West African history has almost no presence in games outside of a handful of one-note villain roles — there's no mechanical or narrative space that treats it seriously.",
    solution:
      "A procedurally generated roguelike where each run reframes a different facet of the period — trade, resistance, displacement — through turn-based combat and environmental storytelling rather than cutscenes.",
    highlights: [
      "Built a procedural level generator with biome- and era-specific tilesets",
      "Prototyped a turn-based combat loop with positioning and terrain effects",
      "Researching primary sources to ground faction design in actual history, not aesthetic shorthand",
    ],

    relatedSlugs: [],
  },

  // ...the remaining game-dev projects (Unity Prefabs Library, and the three
  // in-progress titles from top-of-mind — IRREGULAR, Abɔde, Gold & Iron —
  // once they're ready to be public) move here the same incremental way.
];