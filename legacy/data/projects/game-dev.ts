
import type { Project } from "../../types";

export const gameDevProjects: Project[] = [
  {
    _id: "proj-irregular",
    title: "IRREGULAR",
    slug: { current: "irregular" },
    tagline: "A metroidvania where identity is your weapon",
    description:
      "A metroidvania · puzzle · exploration game set in Geometria, a world of perfect shapes invaded by chaos. As Hexa, a cartographer who never wanted to be a warrior, you absorb the geometry of other shapes and become them, unlocking new ways to move through a world that is breaking down, and confront an enemy whose grievance is not wrong, only its methods.",
    shortDescription: "Shape-shifting metroidvania in a world of perfect geometry",
    mode: "game-dev",
    category: "game",
    role: "Solo game designer & developer",
    client: "Self-initiated",
    year: "2025",
    duration: "In design phase",
    status: "concept",
    order: 14,
    liveUrl: "https://dna-playground.vercel.app/games/irregular",
    images: [],
    orientation: "landscape",

    technologies: ["Game Design", "Level Design", "Systems Design", "Narrative Design", "Art Direction", "Audio Direction"],
    platform: ["PC / Console (TBD)"],

    links: [
      { label: "Read the design doc", url: "https://dna-playground.vercel.app/games/irregular", kind: "live" },
    ],

    problem:
      "Metroidvania progression is almost always about acquiring powers, never about what it means to become someone else. A story where empathy is the ability to shift form, and where being undefined is a crime, needed its own world and its own rules.",
    solution:
      "Geometria: five shape-civilizations, each with its own ruler, territory, and unlock: Circle Plains, Triangle Peaks, Square Citadel, Hexagon Archive, and the fully corrupted Void Core. Hexa's absorbed forms are the movement and puzzle language, and corruption is a visual gradation: pure geometry fragments into chaos as the world breaks down.",
    highlights: [
      "Five zones, each a distinct shape-civilization with its own ruler and act of the story",
      "Form-shifting core loop with Circle, Triangle, Square, and absorbed Chaos forms, each a new way to engage the world",
      "Dual endings at the Void Core: restore geometric law, or integrate chaos into Geometria's future",
      "Locked lore entries, including why the Irregular leader's body is a record of their trauma, revealed through play",
    ],
  },

  {
    _id: "proj-abode",
    title: "Abɔde",
    slug: { current: "abode" },
    tagline: "A Ghanaian zombie survival story",
    description:
      "Survival · action · narrative. A retired colonel, a collapsed country, and two children somewhere in the wreckage. As Col. Kwame Mensah you cross Tema, Accra, Cape Coast, and Kumasi toward the Northern Interior, while a parallel timeline slowly reveals what his daughter Ama was doing the whole time. Survival was never the mission. Family was.",
    shortDescription: "Survival narrative through a collapsed Ghana, told as a military dossier",
    mode: "game-dev",
    category: "game",
    role: "Solo game designer & developer",
    client: "Self-initiated",
    year: "2025",
    duration: "In design phase",
    status: "concept",
    order: 15,
    liveUrl: "https://dna-playground.vercel.app/games/abode",
    images: [],
    orientation: "landscape",

    technologies: ["Game Design", "Narrative Design", "Systems Design", "Art Direction", "Audio Direction", "Worldbuilding"],
    platform: ["PC / Console (TBD)"],

    links: [
      { label: "Read the design doc", url: "https://dna-playground.vercel.app/games/abode", kind: "live" },
    ],

    problem:
      "Survival horror almost never treats an African city as the subject rather than the backdrop. There is no genre game grounded in Ghana, with its real streets, markets, highlife music, and the quiet discipline of a retired soldier.",
    solution:
      "Set in a near-future Ghana after the collapse, Abɔde is presented as a classified military dossier: typewriter type, redacted documents, field reports. Kwame's health is his body, not a bar: he breathes heavier, limps, and the world remembers what he did. Zombies look like neighbors; the horror is recognition, not creature design.",
    highlights: [
      "Dual-track timeline: Kwame's journey and Ama's unseen story, converging on a reunion that reframes the game",
      "Military-dossier presentation with field reports, stamps, capability assessment forms, and an annotated operational map of Ghana",
      "Health as a physical state, and silence as a designed element after every encounter",
      "Audio rooted in Ghana: highlife decays into something haunted as the world falls apart",
    ],
  },

  {
    _id: "proj-gold-and-iron",
    title: "Gold & Iron",
    slug: { current: "gold-and-iron" },
    tagline: "Colonial Gold Coast. A warrior. A legacy.",
    description:
      "Historical · action · mythology. He was betrayed, enslaved, and broken, and still came back with fire in his hands. A three-part saga on the colonial Gold Coast, where the power doesn't die with the man: Part One, The Warrior; Part Two, The Inheritance; Part Three, The Seed.",
    shortDescription: "Three-part historical action-mythology saga on the colonial Gold Coast",
    mode: "game-dev",
    category: "game",
    role: "Solo game designer & developer",
    client: "Self-initiated",
    year: "2025",
    duration: "In design phase",
    status: "concept",
    order: 16,
    liveUrl: "https://dna-playground.vercel.app/games/gold-and-iron",
    images: [],
    orientation: "landscape",

    technologies: ["Game Design", "Narrative Design", "Level Design", "Historical Research", "Art Direction", "Audio Direction"],
    platform: ["PC / Console (TBD)"],

    links: [
      { label: "Read the chronicle", url: "https://dna-playground.vercel.app/games/gold-and-iron", kind: "live" },
    ],

    problem:
      "Colonial-era West African history is either absent from games or flattened into one-note villain roles. The Ashanti Confederacy, the coastal forts, and the slave trade deserve the weight of a real story told from the inside, complexity included.",
    solution:
      "An illuminated-codex presentation of a three-part saga: Kofi's betrayal and the storming of a coastal fort; the inheritance passing to Abena and Elias in the New World, where ancestral power and colonial faith collide; and a third part seeded by both. Two visual languages, warm Ashanti gold against cold colonial iron, carry the whole story.",
    highlights: [
      "Three-part structure: The Warrior, The Inheritance, The Seed. A saga across two continents",
      "Two visual languages as the narrative: organic Ashanti gold vs. ordered colonial iron",
      "Kente weave geometry as the UI language, from health bars to section borders",
      "Research-grounded worldbuilding, from compound houses and the akrafena forge to Elmina, Cape Coast, and the moral complexity of the trade itself",
    ],
  },

  {
    _id: "proj-game-ui-showcase",
    title: "Game UI Showcase",
    slug: { current: "game-ui-showcase" },
    tagline: "Six style directions, nine interactive elements",
    description:
      "A live UI design showcase: HUD stat bars, XP rings, skill hotbars, achievement toasts, floating damage numbers, and more, each rendered in six complete style directions, from Geometric Terminal and Intelligence Dossier to Illuminated Chronicle, Neon Void, Stone & Ember, and Pixel Art. The same data, six different systems.",
    shortDescription: "Every core game UI element re-implemented across six visual languages",
    mode: "game-dev",
    category: "game ui",
    role: "Solo designer & developer",
    client: "Self-initiated",
    year: "2026",
    duration: "Ongoing showcase",
    status: "in-progress",
    order: 17,
    liveUrl: "https://dna-playground.vercel.app/games/ui",
    images: [],
    orientation: "landscape",

    technologies: ["React", "TypeScript", "Framer Motion", "CSS", "UI Systems Design"],
    platform: ["Web"],

    links: [
      { label: "Explore UI elements", url: "https://dna-playground.vercel.app/games/ui", kind: "live" },
    ],

    problem:
      "Game UI is usually designed after the art direction is locked, one style at a time, so a HUD never gets compared across candidates, and the wrong language survives because nothing else was ever built.",
    solution:
      "Prototyped every core UI element in six full style directions at once, pixel art through neon void, so a game's interface language can be chosen from working systems rather than static mockups. Each element is interactive: cooldowns tick down, damage numbers float, achievements fire.",
    highlights: [
      "Six complete style directions, each with its own fonts, palette, borders, and motion language",
      "Nine interactive elements: stat bars, XP rings, skill hotbars, achievement toasts, floating damage numbers, and more",
      "One data set, six renderers: the same element behaves identically while looking completely different",
    ],
  },

  {
    _id: "proj-gamehub-mobile",
    title: "GameHub Mobile",
    slug: { current: "gamehub-mobile" },
    tagline: "A mobile-first web games portal",
    description:
      "A cyberpunk-themed, mobile-first games portal, like Friv or Y8 rebuilt for phone browsers. Pulls 400+ free-to-play games from the FreeToGame API with real thumbnails, genre filters, search, and detail pages, with an offline mock fallback when the API is unreachable.",
    shortDescription: "Mobile-first portal for 400+ free-to-play games",
    mode: "game-dev",
    category: "game",
    role: "Solo developer",
    client: "Self-initiated",
    year: "2026",
    status: "completed",
    featured: true,
    order: 18,

    images: [],
    orientation: "portrait",

    technologies: ["React", "TypeScript", "FreeToGame API", "CSS"],
    platform: ["Web (mobile-first)"],

    githubUrl: "https://github.com/QuayeDNA/gamehub-mobile",

    problem:
      "Game portals are built for desktop first and buried in clutter; on a phone they're a wall of thumbnails with no way to filter 400+ titles down to something you actually want to play.",
    solution:
      "A mobile-first portal with bottom navigation and touch gestures: genre filters, search, and real metadata from the FreeToGame API, styled in a cyberpunk neon so the portal itself has a personality.",
    highlights: [
      "400+ free-to-play games with real thumbnails and metadata, no API key required",
      "Genre browsing and search tuned for thumb-driven mobile navigation",
      "Offline mock fallback and a CORS proxy fallback so the portal never hard-fails",
    ],
  },
];
