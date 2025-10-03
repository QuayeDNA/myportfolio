import React from "react";
import { Code, Briefcase, Award, Cloud, Users } from "lucide-react";

// Type definitions for resume data
export interface ContactInfo {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  profileImage?: string;
  linkedin?: string;
}

export interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  grade?: string;
  status?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface AdditionalInfo {
  languages: string[];
  interests: string[];
  tools: string[];
}

export interface ResumeData {
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  additional: AdditionalInfo;
}

// Shared resume data
export const resumeData: ResumeData = {
  contact: {
    name: "QUAYE DAVID NII AYITEY",
    title: "Freelance Full-Stack Developer & UI/UX Designer",
    location: "Greater Accra, Ghana",
    phone: "+233 59 207 8372",
    email: "quayedavid245@gmail.com",
    github: "github.com/QuayeDNA",
    linkedin: "linkedin.com/in/dave-quaye-dna",
    profileImage: "/assets/profile.png",
  },
  summary:
    "Results-driven Freelance Full-Stack Developer with 3+ years of experience building responsive web applications using React.js, Angular, and Node.js. Currently pursuing Bachelor's degree in Information Technology while delivering high-quality digital solutions. AWS Certified Cloud Practitioner with expertise in modern frontend frameworks, mobile development (React Native), and UI/UX design. Increased application performance by 40% through optimization techniques and delivered 10+ successful projects serving 500+ users. Passionate about creating intuitive user experiences and scalable web solutions.",
  skills: [
    {
      title: "Frontend Technologies",
      icon: React.createElement(Code, { size: 18, className: "mr-2" }),
      skills: [
        "React.js, Angular, Vue.js",
        "TypeScript, JavaScript (ES6+)",
        "React Native, Expo",
        "HTML5, CSS3, SASS",
        "Responsive Design, Mobile-First Development",
      ],
    },
    {
      title: "Backend & Databases",
      icon: React.createElement(Briefcase, { size: 18, className: "mr-2" }),
      skills: [
        "Node.js, Express.js",
        "RESTful APIs, GraphQL",
        "MongoDB, MySQL, PostgreSQL",
        "Firebase, Supabase",
        "Java, C# (Unity)",
      ],
    },
    {
      title: "UI/UX & Design Tools",
      icon: React.createElement(Award, { size: 18, className: "mr-2" }),
      skills: [
        "Figma, Adobe XD, Sketch",
        "Adobe Photoshop, Illustrator",
        "Inkscape, Canva",
        "Prototyping, Wireframing",
        "User Research, Usability Testing",
      ],
    },
    {
      title: "Development Tools & Frameworks",
      icon: React.createElement(Cloud, { size: 18, className: "mr-2" }),
      skills: [
        "Vite, Webpack, Tailwind CSS",
        "Git, GitHub, GitLab",
        "Docker, CI/CD Pipelines",
        "Jest, Cypress Testing",
        "Agile, Scrum Methodologies",
      ],
    },
    {
      title: "Cloud & Content Management",
      icon: React.createElement(Users, { size: 18, className: "mr-2" }),
      skills: [
        "AWS (Certified Cloud Practitioner)",
        "Vercel, Netlify Deployment, Render",
        "WordPress, Contentful, Sanity",
        "Strapi, Headless CMS",
        "SEO Optimization, Analytics",
      ],
    },
  ],
  experience: [
    {
      title: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Ghana (Remote)",
      duration: "2025 - Present",
      responsibilities: [
        "Developed 10+ responsive web applications using React.js and Angular serving 500+ users",
        "Built Campus Guide mobile app with React Native for TTU, achieving 95% user satisfaction",
        "Increased application performance by 40% through optimization and code refactoring",
        "Implemented RESTful APIs and database solutions reducing data retrieval time by 60%",
        "Created UI/UX designs for 8+ projects resulting in 25% increase in user engagement",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Amalitech Ghana",
      location: "Takoradi, Ghana",
      duration: "2024 - 2025",
      responsibilities: [
        "Worked largely on front-end using Angular, React, and various CMS tools",
        "Developed responsive user interfaces and optimized web applications for performance",
        "Implemented best practices for accessibility and SEO",
        "Collaborated with cross-functional teams to deliver high-quality web solutions",
      ],
    },
    {
      title: "Teaching Assistant, Software Engineering",
      company: "IPMC",
      location: "Accra, Ghana",
      duration: "2022 - 2023",
      responsibilities: [
        "Mentored 50+ students in software engineering principles improving success rate by 25%",
        "Provided technical guidance on frontend and backend development concepts",
        "Graded assignments and conducted code reviews for programming projects",
        "Assisted with curriculum development for React.js and Node.js courses",
      ],
    },
    {
      title: "Graphic Design Teaching Assistant",
      company: "Kids Seminar Program",
      location: "Accra, Ghana",
      duration: "2021 - 2022",
      responsibilities: [
        "Taught 30+ children basic graphic design principles using Adobe Creative Suite",
        "Developed engaging educational materials increasing student retention by 40%",
        "Supervised design projects and provided constructive feedback",
        "Collaborated with instructors to improve teaching methodologies",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Takoradi Technical University (TTU)",
      duration: "2024 - 2025",
      status: "In Progress (Final Year)",
    },
    {
      degree: "Higher National Diploma in Information Technology",
      institution: "Takoradi Technical University (TTU)",
      duration: "2021 - 2024",
      grade: "Second Class Upper (GPA: 3.4/4.0)",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2025",
      description: "Credential ID: Badge verified on Credly platform",
    },
    {
      name: "Python Essentials",
      issuer: "Cisco Networking Academy",
      year: "2024",
      description: "Programming fundamentals and problem-solving with Python",
    },
    {
      name: "React Developer Certification",
      issuer: "FreeCodeCamp",
      year: "2023",
      description: "Advanced React concepts, hooks, and state management",
    },
  ],
  additional: {
    languages: ["English (Native/Fluent)", "Twi (Native)"],
    interests: [
      "UI/UX design and user experience optimization",
      "Open-source contributions and community building",
      "Game development with Unity and Godot engines",
      "Mobile app development and cross-platform solutions",
    ],
    tools: [
      "Git/GitHub",
      "Figma/Adobe XD",
      "Jira/Confluence",
      "Docker",
      "Postman",
    ],
  },
};

// Project data for different resume variants
export const projectData = [
  {
    name: "ELMS - Exams Logistic Management System",
    description:
      "Comprehensive platform for managing examination logistics with real-time scheduling and automated notifications",
    technologies: ["React", "Node.js", "Firebase", "TypeScript"],
    url: "github.com/QuayeDNA/elms",
  },
  {
    name: "Campus Guide Mobile App",
    description:
      "React Native application for university campus navigation with interactive maps and real-time location tracking",
    technologies: ["React Native", "Firebase", "Maps API"],
    url: "github.com/QuayeDNA/campus-guide-mobile",
  },
  {
    name: "E-commerce Mobile Data Platform",
    description:
      "Full-stack platform for mobile data trading with admin management and real-time pricing",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    url: "github.com/QuayeDNA/mobile-data-ecommerce",
  },
  {
    name: "Digital Business Card Generator",
    description:
      "Platform for creating and sharing digital business cards with QR code generation and analytics",
    technologies: ["React", "Java", "PostgreSQL", "QR API"],
    url: "github.com/QuayeDNA/digital-business-card",
  },
];
