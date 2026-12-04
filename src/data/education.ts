import type { Education, Mode } from "../types";

function block(text: string) {
  return [{ _type: "block" as const, style: "normal", children: [{ _type: "span" as const, text }] }];
}

export const education: Education[] = [
  {
    _id: "edu-1",
    institution: "Takoradi Technical University",
    degree: "Bachelor of Science",
    field: "Information Technology",
    startDate: "2024-09-01",
    endDate: "2026-06-30",
    current: false,
    description: block("BSc in Information Technology. Software engineering and web development front and center, with the theory to back the practice."),
    highlights: [],
    mode: "software-dev",
    order: 1,
  },
  {
    _id: "edu-2",
    institution: "Takoradi Technical University",
    degree: "Higher National Diploma",
    field: "Information Technology",
    startDate: "2021-09-01",
    endDate: "2024-06-30",
    current: false,
    description: block("Graduated with Second Class Upper division. The three years that taught me to build properly."),
    highlights: ["Second Class Upper (GPA: 3.4/4.0)"],
    mode: "software-dev",
    order: 2,
  },
  {
    _id: "edu-3",
    institution: "Amazon Web Services",
    degree: "AWS Certified Cloud Practitioner",
    field: "Cloud Computing",
    startDate: "2025-01-01",
    endDate: "2025-03-01",
    current: false,
    description: block("Cloud fundamentals and the AWS services that matter. Credential verified on Credly."),
    highlights: [],
    mode: "software-dev",
    order: 3,
  },
  {
    _id: "edu-4",
    institution: "Cisco Networking Academy",
    degree: "Python Essentials",
    field: "Programming",
    startDate: "2024-01-01",
    endDate: "2024-03-01",
    current: false,
    description: block("Programming fundamentals and problem-solving with Python."),
    highlights: [],
    mode: "software-dev",
    order: 4,
  },
  {
    _id: "edu-5",
    institution: "FreeCodeCamp",
    degree: "React Developer Certification",
    field: "Frontend Development",
    startDate: "2023-01-01",
    endDate: "2023-06-01",
    current: false,
    description: block("Advanced React concepts, hooks, and state management, including the framework parts nobody teaches you the fun way."),
    highlights: [],
    mode: "software-dev",
    order: 5,
  },
];

export function getEducation(mode: Mode): Education[] {
  return education.filter((e) => e.mode === mode).sort((a, b) => a.order - b.order);
}