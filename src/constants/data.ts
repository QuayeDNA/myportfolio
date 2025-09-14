import { NavItem } from "../types";

// Navigation items for the right sidebar
export const navigationItems: NavItem[] = [
  {
    id: "profile",
    label: "Profile",
    icon: "User",
    path: "/",
    tooltip: "Profile & About",
  },
  {
    id: "education",
    label: "Education",
    icon: "GraduationCap",
    path: "/education",
    tooltip: "Education & Courses",
  },
  {
    id: "experience",
    label: "Experience",
    icon: "Briefcase",
    path: "/experience",
    tooltip: "Work Experience",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "Code",
    path: "/projects",
    tooltip: "Projects & Portfolio",
  },
  {
    id: "resume",
    label: "Resume",
    icon: "FileText",
    path: "/resume",
    tooltip: "Download Resume",
  },
  {
    id: "contact",
    label: "Contact",
    icon: "Mail",
    path: "/contact",
    tooltip: "Get In Touch",
  },
];

// Demo skills data organized by categories
export const skillsByCategory = {
  design: [
    { id: "photoshop", name: "Photoshop", level: 70 },
    { id: "adobe-xd", name: "Adobe XD", level: 85 },
    { id: "figma", name: "Figma", level: 88 },
    { id: "inkscape", name: "InkScape", level: 95 },
    { id: "illustrator", name: "Illustrator", level: 60 },
  ],
  software: [
    { id: "javascript", name: "JavaScript", level: 75 },
    { id: "react", name: "React", level: 90 },
    { id: "angular", name: "Angular", level: 80 },
    { id: "typescript", name: "TypeScript", level: 85 },
    { id: "nodejs", name: "Node.js", level: 80 },
    { id: "tailwind", name: "Tailwind CSS", level: 95 },
  ],
  technical: [
    { id: "git", name: "Git", level: 90 },
    { id: "aws", name: "AWS", level: 55 },
  ],
  gamedev: [
    { id: "unity", name: "Unity", level: 75 },
    { id: "godot", name: "Godot", level: 70 },
    { id: "gdevelop", name: "GDevelop", level: 80 },
    { id: "aseprite", name: "Aseprite", level: 85 },
    { id: "csharp", name: "C# (Unity)", level: 70 },
  ],
};

// Contact information
export const contactInfo = {
  phone: "+233 592 078 372",
  email: "quayedavid245@gmail.com",
  github: "@QuayeDNA",
  linkedin: "@QuayeDNA",
};

// Services offered
export const services = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Creating intuitive and beautiful user interfaces with great user experience using Figma, Adobe XD, and modern design principles.",
    icon: "Palette",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Building responsive and interactive web applications using React, TypeScript, and modern frontend technologies.",
    icon: "Code",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Designing visual content for branding, marketing, and digital media using industry-standard tools.",
    icon: "Image",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "game-development",
    title: "Game Development",
    description:
      "Creating engaging games and interactive experiences using Unity, Godot, and GDevelop with pixel art and animation.",
    icon: "Gamepad2",
    color: "from-green-500 to-emerald-500",
  },
];
