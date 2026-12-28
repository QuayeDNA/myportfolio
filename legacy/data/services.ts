import type { ProjectCategory } from "../types";

export const services = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Interfaces that feel obvious. I use Figma, Adobe XD, and modern design principles to keep design out of the way of getting things done.",
    icon: "Palette",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description: "Responsive, interactive web applications in React and TypeScript. Fast, accessible, and built to stay fast.",
    icon: "Code",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Visual content for branding, marketing, and digital media, made with the tools the industry actually uses.",
    icon: "Image",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "game-development",
    title: "Game Development",
    description: "Engaging games and interactive experiences in Unity, Godot, and GDevelop, with pixel art and animation included.",
    icon: "Gamepad2",
    color: "from-green-500 to-emerald-500",
  },
];

export const projectCategories: ProjectCategory[] = [
  { id: "software", name: "Software Development", icon: "Code", description: "Web applications, mobile apps, and software solutions", color: "from-blue-500 to-cyan-500" },
  { id: "design", name: "UI/UX Design", icon: "Palette", description: "User interfaces, branding, and visual design projects", color: "from-purple-500 to-pink-500" },
  { id: "game", name: "Game Development", icon: "Gamepad2", description: "Game projects, prototypes, and interactive experiences", color: "from-orange-500 to-red-500" },
  { id: "academic", name: "Academic Projects", icon: "GraduationCap", description: "University assignments and research projects", color: "from-green-500 to-emerald-500" },
];