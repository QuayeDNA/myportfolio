interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  tooltip: string;
}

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
  {
    id: "blog",
    label: "Blog",
    icon: "BookOpen",
    path: "/blog",
    tooltip: "Articles & Insights",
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
  github: "https://github.com/QuayeDNA",
  linkedin: "https://linkedin.com/in/david-quaye-dna",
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

// Blog posts data
export const blogPosts = [
  {
    id: "getting-started-with-react",
    title: "Getting Started with React: A Beginner's Guide",
    date: "2024-09-10",
    excerpt:
      "Learn the fundamentals of React and build your first component in this comprehensive guide.",
    content: `# Getting Started with React: A Beginner's Guide

React is a powerful JavaScript library for building user interfaces. In this post, we'll explore the basics and get you started with your first React application.

## What is React?

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components."

## Setting Up Your Environment

First, make sure you have Node.js installed. Then, create a new React app:

\`\`\`bash
npx create-react-app my-first-app
cd my-first-app
npm start
\`\`\`

## Your First Component

Here's a simple React component:

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
\`\`\`

This is just the beginning. React has much more to offer!
`,
    tags: ["React", "JavaScript", "Frontend"],
    readTime: "5 min read",
  },
  {
    id: "ui-ux-design-principles",
    title: "Essential UI/UX Design Principles for Developers",
    date: "2024-09-05",
    excerpt:
      "Discover key design principles that every developer should know to create better user experiences.",
    content: `# Essential UI/UX Design Principles for Developers

As developers, understanding UI/UX principles can significantly improve the quality of our applications. Let's explore some fundamental concepts.

## 1. Hierarchy and Visual Weight

Use size, color, and typography to guide users' attention to the most important elements first.

## 2. Consistency

Maintain consistent patterns throughout your application to reduce cognitive load.

## 3. Feedback

Always provide clear feedback for user actions, whether it's a button click or form submission.

## 4. Accessibility

Design with accessibility in mind from the start, not as an afterthought.

Remember, good design is invisible. When done right, users don't notice the design - they just enjoy using the product.
`,
    tags: ["UI/UX", "Design", "Accessibility"],
    readTime: "7 min read",
  },
  {
    id: "game-development-with-unity",
    title: "Building Your First Game with Unity",
    date: "2024-08-30",
    excerpt:
      "Step into the world of game development with Unity. Learn the basics and create your first interactive game.",
    content: `# Building Your First Game with Unity

Unity is a powerful game development platform that makes it easy to create games for multiple platforms. Let's build something simple together.

## Getting Started

1. Download and install Unity Hub
2. Create a new 3D project
3. Explore the Unity Editor interface

## Creating Your First Scene

- Add a plane for the ground
- Add a sphere as your player character
- Add basic movement with C# scripts

## Adding Interactivity

Learn about:
- Physics components
- Collision detection
- Input handling
- Basic AI for enemies

Game development is incredibly rewarding. Start small, experiment often, and most importantly - have fun!
`,
    tags: ["Unity", "Game Development", "C#"],
    readTime: "10 min read",
  },
];