import type { Skill, Mode } from "../types";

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
  { _id: "sk-aws", name: "AWS", category: "Cloud", mode: "software-dev", proficiency: 3, experienceLabel: "AWS Certified Cloud Practitioner" },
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
  { _id: "sk-godot", name: "Godot 4", category: "Engine", mode: "game-dev", proficiency: 4, experienceLabel: "Making games since 2014" },
  { _id: "sk-aseprite", name: "Aseprite", category: "Art", mode: "game-dev", proficiency: 4 },
  { _id: "sk-unity", name: "Unity", category: "Engine", mode: "game-dev", proficiency: 3 },
  { _id: "sk-csharp", name: "C#", category: "Languages", mode: "game-dev", proficiency: 3 },
  { _id: "sk-blender", name: "Blender", category: "3D", mode: "game-dev", proficiency: 2 },
  { _id: "sk-3d-modeling", name: "3D Modeling", category: "3D", mode: "game-dev", proficiency: 2 },
  { _id: "sk-procgen", name: "Procedural Generation", category: "Systems", mode: "game-dev", proficiency: 2 },
  { _id: "sk-shader-graph", name: "Shader Graph", category: "Graphics", mode: "game-dev", proficiency: 2 },
  { _id: "sk-game-design", name: "Game Design", category: "Design", mode: "game-dev", proficiency: 3 },
];

export function getSkills(mode: Mode): Skill[] {
  return skills.filter((s) => s.mode === mode);
}