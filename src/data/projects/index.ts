import type { Mode, Project } from "../../types";
import { softwareDevProjects } from "./software-dev";
import { graphicDesignProjects } from "./graphic-design";
import { gameDevProjects } from "./game-dev";

export const projects: Project[] = [...softwareDevProjects, ...graphicDesignProjects, ...gameDevProjects];

export function getProjects(mode: Mode): Project[] {
  return projects.filter((p) => p.mode === mode).sort((a, b) => a.order - b.order);
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getFeaturedProject() {
  const momobridge = projects.find((p) => p.slug.current === "momobridge");
  if (momobridge) return momobridge;
  const featured = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
  return featured[0] ?? null;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug.current === slug);
}