import type { Experience, Mode } from "../types";

function block(text: string) {
  return [{ _type: "block" as const, style: "normal", children: [{ _type: "span" as const, text }] }];
}

export const experience: Experience[] = [
  {
    _id: "exp-1",
    company: "Self-Employed",
    role: "Freelance Full-Stack Developer",
    startDate: "2025-01-01",
    current: true,
    description: block("Building web applications for clients using React, Angular, and Node.js."),
    highlights: [
      "Built 10+ responsive web applications serving 500+ users",
      "Delivered Campus Guide mobile app in React Native with 95% user satisfaction",
      "Cut data retrieval time by 60% through better queries and caching",
      "Created UI/UX designs for 8+ projects that lifted user engagement by 25%",
    ],
    mode: "software-dev",
    order: 1,
    links: [],
  },
  {
    _id: "exp-2",
    company: "Amalitech Ghana",
    role: "Frontend Developer",
    location: "Takoradi, Ghana",
    startDate: "2024-01-01",
    endDate: "2025-01-01",
    description: block("Built and maintained frontend interfaces in Angular, React, and whatever CMS the client preferred that week."),
    highlights: [
      "Developed responsive interfaces tuned for performance and accessibility",
      "Implemented SEO best practices that moved client sites up the rankings",
      "Shipped production-ready software alongside cross-functional teams",
    ],
    mode: "software-dev",
    order: 2,
    links: [],
  },
  {
    _id: "exp-3",
    company: "IPMC",
    role: "Teaching Assistant, Software Engineering",
    location: "Accra, Ghana",
    startDate: "2022-01-01",
    endDate: "2023-12-01",
    description: block("Mentored students through software engineering principles and guided them through real, working projects."),
    highlights: [
      "Mentored 50+ students in software engineering, lifting pass rates by 25%",
      "Led code reviews and gave hands-on guidance on React, Node.js, and database design",
      "Helped build the curriculum for frontend and backend programming courses",
    ],
    mode: "software-dev",
    order: 3,
    links: [],
  },
  {
    _id: "exp-4",
    company: "Kids Seminar Program",
    role: "Graphic Design Teaching Assistant",
    location: "Accra, Ghana",
    startDate: "2021-06-01",
    endDate: "2022-05-01",
    description: block("Taught basic graphic design principles to young learners using the industry-standard tools."),
    highlights: [
      "Taught 30+ children graphic design fundamentals with Adobe Creative Suite",
      "Built educational materials that kept student retention at 40%",
      "Guided hands-on design projects and gave feedback that actually landed",
    ],
    mode: "graphic-design",
    order: 4,
    links: [],
  },
];

export function getExperience(mode: Mode): Experience[] {
  return experience.filter((e) => e.mode === mode).sort((a, b) => a.order - b.order);
}