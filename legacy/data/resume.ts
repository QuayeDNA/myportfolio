import React from "react";
import type { ResumeData } from "../types/resume";

export const resumeData: ResumeData = {
  contact: {
    name: "QUAYE DAVID NII AYITEY",
    title: "Full-Stack Developer & UI/UX Designer",
    location: "Greater Accra, Ghana",
    phone: "+233 59 207 8372",
    email: "quayedavid245@gmail.com",
    github: "github.com/QuayeDNA",
    linkedin: "linkedin.com/in/quayedna",
    profileImage: "/assets/profile.png",
  },
  summary:
    "I build software for a living and games for fun. Three-plus years shipping responsive web applications in React, Angular, and Node.js from Accra, Ghana, while finishing a degree in Information Technology. AWS-certified, React Native curious, and fluent in the messy middle between design and code.",
  skills: [
    {
      title: "Frontend Technologies",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ FE ]"),
      skills: ["React.js, Angular, Vue.js", "TypeScript, JavaScript (ES6+)", "React Native, Expo", "HTML5, CSS3, SASS", "Responsive Design, Mobile-First Development"],
    },
    {
      title: "Backend & Databases",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ BE ]"),
      skills: ["Node.js, Express.js", "RESTful APIs, GraphQL", "MongoDB, MySQL, PostgreSQL", "Firebase, Supabase", "Java, C# (Unity)"],
    },
    {
      title: "UI/UX & Design Tools",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ UX ]"),
      skills: ["Figma, Adobe XD, Sketch", "Adobe Photoshop, Illustrator", "Inkscape, Canva", "Prototyping, Wireframing", "User Research, Usability Testing"],
    },
    {
      title: "Development Tools & Frameworks",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ DV ]"),
      skills: ["Vite, Webpack, Tailwind CSS", "Git, GitHub, GitLab", "Docker, CI/CD Pipelines", "Jest, Cypress Testing", "Agile, Scrum Methodologies"],
    },
    {
      title: "Cloud & Content Management",
      icon: React.createElement("span", { className: "mr-2 font-mono text-xs" }, "[ CC ]"),
      skills: ["AWS (Certified Cloud Practitioner)", "Vercel, Netlify Deployment, Render", "WordPress, Contentful, Sanity", "Strapi, Headless CMS", "SEO Optimization, Analytics"],
    },
  ],
  experience: [
    {
      title: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Ghana (Remote)",
      duration: "2025 - Present",
      responsibilities: [
        "Built 10+ responsive web applications in React and Angular serving 500+ users",
        "Shipped the Campus Guide mobile app in React Native for TTU",
        "Improved application performance by 40% through optimization and refactoring",
        "Designed RESTful APIs and databases, cutting data retrieval time by 60%",
        "Designed UI/UX for 8+ projects, lifting engagement by 25%",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Amalitech Ghana",
      location: "Takoradi, Ghana",
      duration: "2024 - 2025",
      responsibilities: [
        "Worked on the front end in Angular, React, and a variety of CMS tools",
        "Developed responsive interfaces and optimized web apps for performance",
        "Implemented accessibility and SEO best practices across client sites",
        "Shipped solid sites together with cross-functional teams",
      ],
    },
    {
      title: "Teaching Assistant, Software Engineering",
      company: "IPMC",
      location: "Accra, Ghana",
      duration: "2022 - 2023",
      responsibilities: [
        "Mentored 50+ students in software engineering, lifting pass rates by 25%",
        "Guided students through frontend and backend development concepts",
        "Graded assignments and led code reviews on programming projects",
        "Helped shape the curriculum for React and Node.js courses",
      ],
    },
    {
      title: "Graphic Design Teaching Assistant",
      company: "Kids Seminar Program",
      location: "Accra, Ghana",
      duration: "2021 - 2022",
      responsibilities: [
        "Taught 30+ children basic graphic design principles with Adobe Creative Suite",
        "Made learning materials that bumped student retention by 40%",
        "Oversaw design projects and gave feedback that stuck",
      ],
    },
  ],
  education: [
    { degree: "Bachelor of Science in Information Technology", institution: "Takoradi Technical University (TTU)", duration: "2024 - 2025", status: "In Progress (Final Year)" },
    { degree: "Higher National Diploma in Information Technology", institution: "Takoradi Technical University (TTU)", duration: "2021 - 2024", grade: "Second Class Upper (GPA: 3.4/4.0)" },
  ],
  certifications: [
    { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", description: "Credential verified on Credly." },
    { name: "Python Essentials", issuer: "Cisco Networking Academy", year: "2024", description: "Practical problem-solving and programming fundamentals in Python" },
    { name: "IBM Project Management Certification", issuer: "IBM Skill Build Course", year: "2025", description: "Project management fundamentals from the team that wrote the book" },
    { name: "React Developer Certification", issuer: "FreeCodeCamp", year: "2023", description: "Advanced React, hooks, and state management" },
  ],
  additional: {
    languages: ["English (Native/Fluent)"],
    interests: [
      "UI/UX design and user experience optimization",
      "Open-source contributions and community building",
      "Game development with Godot and Unity engines",
      "Mobile app development and cross-platform solutions",
    ],
    tools: ["Git/GitHub", "Figma/Adobe XD", "Jira/Confluence", "Docker", "Postman"],
  },
};