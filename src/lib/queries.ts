import type { Mode } from "./types";

/* ─── Profile ─── */

export const profileQuery = `*[_type == "profile"][0]`;

/* ─── Education ─── */

export const educationQuery = (mode?: Mode) => {
  const filter = mode ? ` && "${mode}" in modes` : "";
  return `*[_type == "education"${filter}] | order(order asc)`;
};

export const educationByIdQuery = (id: string) =>
  `*[_type == "education" && _id == "${id}"][0]`;

/* ─── Experience ─── */

export const experienceQuery = (mode?: Mode) => {
  const filter = mode ? ` && "${mode}" in modes` : "";
  return `*[_type == "experience"${filter}] | order(order asc)`;
};

export const experienceByIdQuery = (id: string) =>
  `*[_type == "experience" && _id == "${id}"][0]`;

/* ─── Projects ─── */

export const projectsQuery = (mode?: Mode, featuredOnly?: boolean) => {
  const filters = ['_type == "project"'];
  if (mode) filters.push(`"${mode}" in modes`);
  if (featuredOnly) filters.push("featured == true");
  return `*[${filters.join(" && ")}] | order(order asc)`;
};

export const projectBySlugQuery = (slug: string) =>
  `*[_type == "project" && slug.current == "${slug}"][0]`;

/* ─── Blog ─── */

export const blogPostsQuery = (mode?: Mode) => {
  const filter = mode ? ` && "${mode}" in modes` : "";
  return `*[_type == "blogPost"${filter}] | order(publishedAt desc)`;
};

export const blogPostBySlugQuery = (slug: string) =>
  `*[_type == "blogPost" && slug.current == "${slug}"][0]`;

/* ─── Skills ─── */

export const skillsQuery = (mode?: Mode) => {
  const filter = mode ? ` && "${mode}" in modes` : "";
  return `*[_type == "skill"${filter}]`;
};

export const skillsByCategoryQuery = (mode?: Mode) => {
  const filter = mode ? ` && "${mode}" in modes` : "";
  return `*[_type == "skill"${filter}] | order(category asc)`;
};
