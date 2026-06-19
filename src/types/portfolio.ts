export type ProjectCategory = "web" | "mobile" | "game" | "design" | "fullstack";

export type Orientation = "portrait" | "landscape" | "square";

export enum Status {
  Completed = "completed",
  InProgress = "in-progress",
  Concept = "concept"
}

export type Project = {
  id: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  stack: string[];
  github: string | null;
  live: string | null;
  year: string;
  images?: string[];
  orientation?: Orientation;
  status?: Status;
}
