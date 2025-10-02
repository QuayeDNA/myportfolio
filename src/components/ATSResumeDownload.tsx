import React, { useState, useEffect } from "react";
import {
  generateProfessionalDocx,
  generateProfessionalPDF,
  createStyledResumeElement,
} from "./resumeExport";
import { Download, FileText, ChevronDown } from "lucide-react";

interface ATSResumeData {
  contact: {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    github: string;
    linkedin?: string;
  };
  summary: string;
  skills: {
    frontend: string[];
    backend: string[];
    design: string[];
    tools: string[];
    cloud: string[];
  };
  experience: Array<{
    title: string;
    company: string;
    location: string;
    duration: string;
    achievements: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    duration: string;
    grade?: string;
    status?: string;
  }>;
  certifications: Array<{
    name: string;
    issuer: string;
    year: string;
  }>;
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
    url?: string;
  }>;
}

type ResumeVariant = "fullstack" | "frontend" | "uiux";

interface ResumeVariants {
  [key: string]: {
    title: string;
    contact: Partial<ATSResumeData["contact"]>;
    summary: string;
    skills: Partial<ATSResumeData["skills"]>;
    prioritizedProjects: string[];
  };
}

const resumeVariants: ResumeVariants = {
  fullstack: {
    title: "Full-Stack Developer",
    contact: {
      title: "Freelance Full-Stack Developer",
    },
    summary:
      "Results-driven Freelance Full-Stack Developer with 3+ years of experience building scalable web applications using React.js, Angular, Node.js, and modern databases. Currently pursuing Bachelor's degree in Information Technology while delivering high-quality digital solutions. AWS Certified Cloud Practitioner with expertise in both frontend and backend technologies. Increased application performance by 40% and delivered 10+ successful projects serving 500+ users.",
    skills: {
      frontend: [
        "React.js",
        "Angular",
        "Vue.js",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "React Native",
        "Expo",
        "Responsive Design",
        "Mobile-First Development",
      ],
      backend: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "GraphQL",
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Firebase",
        "Supabase",
        "Java",
      ],
      tools: [
        "Git",
        "GitHub",
        "GitLab",
        "Vite",
        "Webpack",
        "Docker",
        "CI/CD",
        "Jest",
        "Cypress",
        "Postman",
        "Jira",
        "Confluence",
      ],
      cloud: [
        "AWS",
        "Vercel",
        "Netlify",
        "WordPress",
        "Contentful",
        "Sanity",
        "Strapi",
        "SEO Optimization",
        "Google Analytics",
      ],
    },
    prioritizedProjects: [
      "ELMS - Exams Logistic Management System",
      "Campus Guide Mobile App",
      "E-commerce Mobile Data Platform",
      "Digital Business Card Generator",
    ],
  },
  frontend: {
    title: "Frontend Developer",
    contact: {
      title: "Frontend Developer & UI/UX Designer",
    },
    summary:
      "Passionate Frontend Developer with 3+ years of experience creating responsive, user-centric web applications using React.js, Angular, and modern JavaScript frameworks. Specialized in building intuitive user interfaces that serve 500+ users with 95% satisfaction rates. Currently pursuing Bachelor's degree while delivering pixel-perfect designs and optimized performance improvements of up to 40%.",
    skills: {
      frontend: [
        "React.js",
        "Angular",
        "Vue.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "SASS/SCSS",
        "React Native",
        "Responsive Design",
        "Mobile-First Development",
        "Progressive Web Apps",
      ],
      design: [
        "Figma",
        "Adobe XD",
        "Sketch",
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Prototyping",
        "Wireframing",
        "User Research",
        "Usability Testing",
        "Design Systems",
      ],
      tools: [
        "Vite",
        "Webpack",
        "Tailwind CSS",
        "Bootstrap",
        "Material-UI",
        "Styled Components",
        "Git",
        "GitHub",
        "Jest",
        "Cypress",
        "Storybook",
        "Chrome DevTools",
      ],
    },
    prioritizedProjects: [
      "Personal Portfolio Website",
      "Mobile Coffee Shop UI Design",
      "Campus Guide Mobile App",
      "Analytics Dashboard UI Design",
    ],
  },
  uiux: {
    title: "UI/UX Designer",
    contact: {
      title: "UI/UX Designer & Frontend Developer",
    },
    summary:
      "Creative UI/UX Designer with 3+ years of experience designing intuitive digital experiences that drive user engagement by 25%. Specialized in user-centered design, prototyping, and frontend implementation. Successfully designed interfaces for 10+ projects serving 500+ users. Combines design expertise with technical skills in React.js and modern web technologies for seamless design-to-development workflows.",
    skills: {
      design: [
        "Figma",
        "Adobe XD",
        "Sketch",
        "Adobe Creative Suite",
        "InVision",
        "Principle",
        "Prototyping",
        "Wireframing",
        "User Research",
        "Usability Testing",
        "Information Architecture",
        "Design Systems",
        "Accessibility Design",
        "Mobile Design",
      ],
      frontend: [
        "React.js",
        "HTML5",
        "CSS3",
        "SASS",
        "Tailwind CSS",
        "Bootstrap",
        "Responsive Design",
        "CSS Grid",
        "Flexbox",
        "Animation Libraries",
      ],
      tools: [
        "Miro",
        "FigJam",
        "Maze",
        "Hotjar",
        "Google Analytics",
        "A/B Testing Tools",
        "Git",
        "Zeplin",
        "Abstract",
        "Notion",
        "Slack",
      ],
    },
    prioritizedProjects: [
      "Mobile Coffee Shop UI Design",
      "Vector Art Nature Collection",
      "Analytics Dashboard UI Design",
      "Restaurant Brand Identity",
    ],
  },
};

const atsResumeData: ATSResumeData = {
  contact: {
    name: "QUAYE DAVID NII AYITEY",
    title: "Freelance Full-Stack Developer & UI/UX Designer",
    location: "Greater Accra, Ghana",
    phone: "+233 59 207 8372",
    email: "quayedavid245@gmail.com",
    github: "github.com/QuayeDNA",
    linkedin: "linkedin.com/in/dave-quaye-dna",
  },
  summary:
    "Results-driven Freelance Full-Stack Developer with 3+ years of experience building responsive web applications using React.js, Angular, and Node.js. Currently pursuing Bachelor's degree in Information Technology while delivering high-quality digital solutions. AWS Certified Cloud Practitioner with expertise in modern frontend frameworks, mobile development, and UI/UX design. Increased application performance by 40% through optimization techniques and delivered 10+ successful projects serving 500+ users.",
  skills: {
    frontend: [
      "React.js",
      "Angular",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Native",
      "Expo",
      "Responsive Design",
      "Mobile-First Development",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Firebase",
      "Supabase",
      "Java",
    ],
    design: [
      "Figma",
      "Adobe XD",
      "Sketch",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Inkscape",
      "Prototyping",
      "Wireframing",
      "User Research",
      "Usability Testing",
    ],
    tools: [
      "Git",
      "GitHub",
      "GitLab",
      "Vite",
      "Webpack",
      "Docker",
      "CI/CD",
      "Jest",
      "Cypress",
      "Postman",
      "Jira",
      "Confluence",
    ],
    cloud: [
      "AWS",
      "Vercel",
      "Netlify",
      "WordPress",
      "Contentful",
      "Sanity",
      "Strapi",
      "SEO Optimization",
      "Google Analytics",
    ],
  },
  experience: [
    {
      title: "Frontend Developer",
      company: "Amalitech Ghana",
      location: "Takoradi, Ghana",
      duration: "2024-2025",
      achievements: [
        "Worked largely on front-end using Angular, React, and various CMS tools",
        "Collaborated using Jira and Confluence for project management and documentation",
        "Focused on designing and implementing clean, responsive user interfaces",
        "Integrated content via CMS platforms to deliver dynamic web solutions",
        "Contributed to team projects following Agile development methodologies",
      ],
    },
    {
      title: "React Native Developer (Freelancer)",
      company: "IT Department, Takoradi Technical University",
      location: "Takoradi, Ghana",
      duration: "2023 - 2024",
      achievements: [
        'Developed "Campus Guide App" using React Native',
        "Implemented UI features, connected app front-end to backend data/APIs",
        "Ensured usability and performance optimization for mobile users",
        "Delivered project meeting university requirements and user expectations",
      ],
    },
    {
      title: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Ghana (Remote)",
      duration: "2023 - Present",
      achievements: [
        "Developed 10+ responsive web applications using React.js and Angular serving 500+ users",
        "Built Campus Guide mobile app with React Native for TTU achieving 95% user satisfaction",
        "Increased application performance by 40% through optimization and code refactoring",
        "Implemented RESTful APIs and database solutions reducing data retrieval time by 60%",
        "Created UI/UX designs for 8+ projects resulting in 25% increase in user engagement",
      ],
    },
    {
      title: "Teaching Assistant, Software Engineering",
      company: "IPMC",
      location: "Accra, Ghana",
      duration: "2022 - 2023",
      achievements: [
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
      achievements: [
        "Taught 30+ children basic graphic design principles using Adobe Creative Suite",
        "Developed engaging educational materials increasing student retention by 40%",
        "Supervised design projects and provided constructive feedback",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Takoradi Technical University",
      duration: "2024 - 2025",
      status: "In Progress (Final Year)",
    },
    {
      degree: "Higher National Diploma in Information Technology",
      institution: "Takoradi Technical University",
      duration: "2021 - 2024",
      grade: "Second Class Upper (GPA: 3.4/4.0)",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2025",
    },
    {
      name: "Python Essentials",
      issuer: "Cisco Networking Academy",
      year: "2024",
    },
    {
      name: "React Developer Certification",
      issuer: "FreeCodeCamp",
      year: "2023",
    },
  ],
  projects: [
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
  ],
};

interface ATSResumeDownloadProps {
  className?: string;
}

export const ATSResumeDownload: React.FC<ATSResumeDownloadProps> = ({
  className = "",
}) => {
  const [selectedVariant, setSelectedVariant] =
    useState<ResumeVariant>("fullstack");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const generateATSResumeHTML = (variant: ResumeVariant) => {
    const baseData = atsResumeData;
    const variantData = resumeVariants[variant];

    // Merge base data with variant-specific data
    const data = {
      ...baseData,
      contact: { ...baseData.contact, ...variantData.contact },
      summary: variantData.summary,
      skills: { ...baseData.skills, ...variantData.skills },
      projects: baseData.projects
        .filter((project) =>
          variantData.prioritizedProjects.includes(project.name)
        )
        .slice(0, 4), // Limit to top 4 projects for ATS
    };

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.contact.name} - Resume</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 8.5in;
            margin: 0 auto;
            padding: 0.5in;
            font-size: 11pt;
        }
        h1 { font-size: 18pt; margin-bottom: 5pt; text-align: center; }
        h2 { font-size: 14pt; margin: 15pt 0 8pt 0; border-bottom: 1px solid #333; padding-bottom: 2pt; }
        h3 { font-size: 12pt; margin: 10pt 0 5pt 0; }
        .contact-info { text-align: center; margin-bottom: 15pt; }
        .contact-info div { margin: 2pt 0; }
        .section { margin-bottom: 15pt; }
        .job-header { display: flex; justify-content: space-between; font-weight: bold; }
        .company { font-style: italic; margin-bottom: 5pt; }
        ul { margin: 5pt 0; padding-left: 20pt; }
        li { margin-bottom: 3pt; }
        .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10pt; }
        .skill-category { margin-bottom: 8pt; }
        .skill-category h4 { margin: 0 0 3pt 0; font-size: 11pt; }
        .projects .project { margin-bottom: 8pt; }
        .project h4 { margin: 0 0 2pt 0; }
        .tech-stack { font-style: italic; color: #666; font-size: 10pt; }
        @media print {
            body { margin: 0; padding: 0.25in; }
            h1 { font-size: 16pt; }
            h2 { font-size: 12pt; }
            .skills-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <h1>${data.contact.name}</h1>
    <div class="contact-info">
        <div>${data.contact.title}</div>
        <div>${data.contact.location}</div>
        <div>Phone: ${data.contact.phone} | Email: ${data.contact.email}</div>
        <div>GitHub: ${data.contact.github} | LinkedIn: ${
      data.contact.linkedin
    }</div>
    </div>

    <div class="section">
        <h2>PROFESSIONAL SUMMARY</h2>
        <p>${data.summary}</p>
    </div>

    <div class="section">
        <h2>TECHNICAL SKILLS</h2>
        <div class="skills-grid">
            <div class="skill-category">
                <h4>Frontend Technologies:</h4>
                <p>${data.skills.frontend.join(", ")}</p>
            </div>
            <div class="skill-category">
                <h4>Backend & Databases:</h4>
                <p>${data.skills.backend.join(", ")}</p>
            </div>
            <div class="skill-category">
                <h4>Design & UX Tools:</h4>
                <p>${data.skills.design.join(", ")}</p>
            </div>
            <div class="skill-category">
                <h4>Development Tools:</h4>
                <p>${data.skills.tools.join(", ")}</p>
            </div>
        </div>
        <div class="skill-category">
            <h4>Cloud & CMS:</h4>
            <p>${data.skills.cloud.join(", ")}</p>
        </div>
    </div>

    <div class="section">
        <h2>PROFESSIONAL EXPERIENCE</h2>
        ${data.experience
          .map(
            (exp) => `
            <div style="margin-bottom: 12pt;">
                <div class="job-header">
                    <span>${exp.title}</span>
                    <span>${exp.duration}</span>
                </div>
                <div class="company">${exp.company}, ${exp.location}</div>
                <ul>
                    ${exp.achievements
                      .map((achievement) => `<li>${achievement}</li>`)
                      .join("")}
                </ul>
            </div>
        `
          )
          .join("")}
    </div>

    <div class="section">
        <h2>KEY PROJECTS</h2>
        <div class="projects">
            ${data.projects
              .map(
                (project) => `
                <div class="project">
                    <h4>${project.name}</h4>
                    <p>${project.description}</p>
                    <div class="tech-stack">Technologies: ${project.technologies.join(
                      ", "
                    )}</div>
                    ${
                      project.url
                        ? `<div style="font-size: 10pt;">Repository: ${project.url}</div>`
                        : ""
                    }
                </div>
            `
              )
              .join("")}
        </div>
    </div>

    <div class="section">
        <h2>EDUCATION</h2>
        ${data.education
          .map(
            (edu) => `
            <div style="margin-bottom: 8pt;">
                <div class="job-header">
                    <span>${edu.degree}</span>
                    <span>${edu.duration}</span>
                </div>
                <div class="company">${edu.institution}</div>
                ${edu.grade ? `<div>${edu.grade}</div>` : ""}
                ${edu.status ? `<div>${edu.status}</div>` : ""}
            </div>
        `
          )
          .join("")}
    </div>

    <div class="section">
        <h2>CERTIFICATIONS</h2>
        ${data.certifications
          .map(
            (cert) => `
            <div style="margin-bottom: 5pt;">
                <strong>${cert.name}</strong> - ${cert.issuer} (${cert.year})
            </div>
        `
          )
          .join("")}
    </div>

    <div class="section">
        <h2>ADDITIONAL INFORMATION</h2>
        <p><strong>Languages:</strong> English (Native), Twi (Native)</p>
        <p><strong>Interests:</strong> Open-source contributions, UI/UX design, game development, mobile applications</p>
        <p><strong>Availability:</strong> Available for freelance projects and full-time opportunities</p>
    </div>

    <div style="text-align: center; margin-top: 20pt; font-size: 10pt; color: #666;">
        References available upon request
    </div>
</body>
</html>`;
  };

  const openATSResumePreview = () => {
    const htmlContent = generateATSResumeHTML(selectedVariant);
    const newWindow = window.open("", "_blank");
    if (newWindow) {
      newWindow.document.open();
      newWindow.document.write(htmlContent);
      newWindow.document.close();
    }
  };

  // Professional DOCX download
  const downloadProfessionalDocx = async () => {
    try {
      const baseData = atsResumeData;
      const variantData = resumeVariants[selectedVariant];

      const resumeData = {
        contact: { ...baseData.contact, ...variantData.contact },
        summary: variantData.summary,
        skills: { ...baseData.skills, ...variantData.skills },
        experience: baseData.experience,
        education: baseData.education,
        certifications: baseData.certifications,
      };

      await generateProfessionalDocx(
        resumeData,
        variantData.title.replace(/\s+/g, "_")
      );
    } catch (error) {
      console.error("Error generating DOCX:", error);
      alert("Error generating DOCX file. Please try again.");
    }
  };

  // Professional PDF download
  const downloadProfessionalPDF = async () => {
    try {
      const baseData = atsResumeData;
      const variantData = resumeVariants[selectedVariant];

      const resumeData = {
        contact: { ...baseData.contact, ...variantData.contact },
        summary: variantData.summary,
        skills: { ...baseData.skills, ...variantData.skills },
        experience: baseData.experience,
        education: baseData.education,
        certifications: baseData.certifications,
      };

      // Create temporary styled element
      const element = createStyledResumeElement(resumeData);

      // Generate PDF
      await generateProfessionalPDF(
        "pdf-resume-container",
        `David_Quaye_${variantData.title.replace(/\s+/g, "_")}_Resume.pdf`
      );

      // Clean up
      document.body.removeChild(element);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error generating PDF file. Please try again.");
    }
  };

  // Global event handlers for MainLayout buttons
  useEffect(() => {
    const handleDocx = () => downloadProfessionalDocx();
    const handlePdf = () => downloadProfessionalPDF();
    const handlePrint = () => openATSResumePreview();
    window.addEventListener("ats-resume-docx", handleDocx);
    window.addEventListener("ats-resume-pdf", handlePdf);
    window.addEventListener("ats-resume-print", handlePrint);
    return () => {
      window.removeEventListener("ats-resume-docx", handleDocx);
      window.removeEventListener("ats-resume-pdf", handlePdf);
      window.removeEventListener("ats-resume-print", handlePrint);
    };
  }, [selectedVariant]);

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <FileText className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-yellow-300 mb-1">
              Professional Resume Download
            </h3>
            <p className="text-xs text-yellow-200/80 mb-3">
              Download a professionally formatted resume optimized for ATS
              systems and human readers. Available in PDF and DOCX formats with
              role-specific variants to match your target position.
            </p>

            {/* Role Selector Dropdown */}
            <div className="mb-3">
              <div className="block text-xs font-medium text-yellow-300 mb-1">
                Select Role Variant:
              </div>
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full flex items-center justify-between bg-yellow-600/20 border border-yellow-600/50 text-yellow-300 px-3 py-2 rounded-lg text-sm hover:bg-yellow-600/30 transition-colors"
                >
                  <span>{resumeVariants[selectedVariant].title}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-yellow-600/30 rounded-lg shadow-lg z-10">
                    {Object.entries(resumeVariants).map(([key, variant]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setSelectedVariant(key as ResumeVariant);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-yellow-600/20 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                          selectedVariant === key
                            ? "bg-yellow-600/30 text-yellow-300"
                            : "text-gray-300"
                        }`}
                      >
                        {variant.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={downloadProfessionalPDF}
                className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
              <button
                onClick={downloadProfessionalDocx}
                className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                <span>Download DOCX</span>
              </button>
              <button
                onClick={openATSResumePreview}
                className="flex items-center justify-center space-x-2 bg-yellow-600/20 border border-yellow-600/50 hover:bg-yellow-600/30 text-yellow-300 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
              >
                <FileText className="w-4 h-4" />
                <span>Preview</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
