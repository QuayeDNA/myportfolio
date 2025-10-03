import React, { useState, useMemo } from "react";
import { Download, Printer, Briefcase } from "lucide-react";
import {
  resumeData,
  type ResumeData,
  type SkillCategory,
  type Experience,
} from "../constants/resumeData";
import { generateResumeDocx, handlePrintResume } from "../utils/resumeExport";
import "../styles/ats-resume.css";

// Job role definitions
export type JobRole = "fullstack-fe-heavy" | "frontend" | "ui-ux-design";

interface JobRoleConfig {
  title: string;
  description: string;
  prioritySkills: string[];
  relevantExperience: string[];
  customSummary: string;
  skillsToHighlight: string[];
}

const JOB_ROLE_CONFIGS: Record<JobRole, JobRoleConfig> = {
  "fullstack-fe-heavy": {
    title: "Full-Stack Developer (Frontend Heavy)",
    description:
      "Emphasizes full-stack capabilities with strong frontend focus",
    prioritySkills: [
      "Frontend Technologies",
      "Backend & Databases",
      "Development Tools & Frameworks",
      "Cloud & Content Management",
    ],
    relevantExperience: [
      "Developed 10+ responsive web applications using React.js and Angular serving 500+ users",
      "Implemented RESTful APIs and database solutions reducing data retrieval time by 60%",
      "Increased application performance by 40% through optimization and code refactoring",
      "Built Campus Guide mobile app with React Native for TTU, achieving 95% user satisfaction",
      "Worked largely on front-end using Angular, React, and various CMS tools",
    ],
    customSummary:
      "Results-driven Full-Stack Developer with 3+ years of experience specializing in frontend-heavy development using React.js, Angular, and Node.js. AWS Certified Cloud Practitioner with expertise in building scalable web applications and RESTful APIs. Increased application performance by 40% and delivered 10+ successful projects serving 500+ users. Strong focus on creating responsive, user-centric interfaces while maintaining robust backend architectures.",
    skillsToHighlight: [
      "React.js, Angular, Vue.js",
      "Node.js, Express.js",
      "TypeScript, JavaScript (ES6+)",
      "RESTful APIs, GraphQL",
      "MongoDB, MySQL, PostgreSQL",
      "AWS (Certified Cloud Practitioner)",
      "React Native, Expo",
    ],
  },
  frontend: {
    title: "Frontend Developer",
    description:
      "Focused on frontend development and user interface implementation",
    prioritySkills: [
      "Frontend Technologies",
      "Development Tools & Frameworks",
      "UI/UX & Design Tools",
    ],
    relevantExperience: [
      "Developed 10+ responsive web applications using React.js and Angular serving 500+ users",
      "Increased application performance by 40% through optimization and code refactoring",
      "Worked largely on front-end using Angular, React, and various CMS tools",
      "Developed responsive user interfaces and optimized web applications for performance",
      "Implemented best practices for accessibility and SEO",
    ],
    customSummary:
      "Passionate Frontend Developer with 3+ years of experience creating responsive, high-performance web applications using React.js, Angular, and modern JavaScript frameworks. Expertise in TypeScript, mobile-first development, and performance optimization. Delivered 10+ successful projects with 40% performance improvements and exceptional user experiences. Strong focus on accessibility, SEO optimization, and modern development practices.",
    skillsToHighlight: [
      "React.js, Angular, Vue.js",
      "TypeScript, JavaScript (ES6+)",
      "HTML5, CSS3, SASS",
      "Responsive Design, Mobile-First Development",
      "React Native, Expo",
      "Vite, Webpack, Tailwind CSS",
      "Jest, Cypress Testing",
    ],
  },
  "ui-ux-design": {
    title: "UI/UX Designer & Developer",
    description: "Combines design expertise with development skills",
    prioritySkills: [
      "UI/UX & Design Tools",
      "Frontend Technologies",
      "Development Tools & Frameworks",
    ],
    relevantExperience: [
      "Created UI/UX designs for 8+ projects resulting in 25% increase in user engagement",
      "Developed engaging educational materials increasing student retention by 40%",
      "Taught 30+ children basic graphic design principles using Adobe Creative Suite",
      "Built Campus Guide mobile app with React Native for TTU, achieving 95% user satisfaction",
      "Developed responsive user interfaces and optimized web applications for performance",
    ],
    customSummary:
      "Creative UI/UX Designer and Frontend Developer with 3+ years of experience creating intuitive digital experiences. Expert in Figma, Adobe Creative Suite, and modern frontend frameworks. Increased user engagement by 25% through thoughtful design and delivered 8+ successful design projects. Strong background in user research, prototyping, and translating designs into responsive, accessible web applications.",
    skillsToHighlight: [
      "Figma, Adobe XD, Sketch",
      "Adobe Photoshop, Illustrator",
      "Prototyping, Wireframing",
      "User Research, Usability Testing",
      "React.js, Angular, Vue.js",
      "HTML5, CSS3, SASS",
      "Responsive Design, Mobile-First Development",
    ],
  },
};

interface ATSResumeProps {
  data?: ResumeData;
  showDownloadButtons?: boolean;
  defaultJobRole?: JobRole;
}

const ATSResume: React.FC<ATSResumeProps> = ({
  data = resumeData,
  showDownloadButtons = true,
  defaultJobRole = "fullstack-fe-heavy",
}) => {
  const [selectedJobRole, setSelectedJobRole] =
    useState<JobRole>(defaultJobRole);

  // Dynamic content generation functions
  const getTailoredSkills = useMemo((): SkillCategory[] => {
    const config = JOB_ROLE_CONFIGS[selectedJobRole];
    const priorityOrder = config.prioritySkills;

    // Sort skills based on priority and filter relevant skills
    const sortedSkills = data.skills
      .sort((a, b) => {
        const aIndex = priorityOrder.indexOf(a.title);
        const bIndex = priorityOrder.indexOf(b.title);

        if (aIndex === -1 && bIndex === -1) return 0;
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      })
      .filter((skillCategory) => priorityOrder.includes(skillCategory.title))
      .map((skillCategory) => ({
        ...skillCategory,
        skills: skillCategory.skills
          .filter((skill) =>
            config.skillsToHighlight.some(
              (highlightSkill) =>
                skill.toLowerCase().includes(highlightSkill.toLowerCase()) ||
                highlightSkill.toLowerCase().includes(skill.toLowerCase())
            )
          )
          .slice(0, 6), // Limit to top 6 skills per category
      }))
      .filter((skillCategory) => skillCategory.skills.length > 0);

    return sortedSkills;
  }, [selectedJobRole, data.skills]);

  const getTailoredExperience = useMemo((): Experience[] => {
    const config = JOB_ROLE_CONFIGS[selectedJobRole];

    return data.experience
      .map((exp) => ({
        ...exp,
        responsibilities: exp.responsibilities
          .filter((resp) =>
            config.relevantExperience.some(
              (relevant) =>
                resp.toLowerCase().includes(relevant.toLowerCase()) ||
                relevant.toLowerCase().includes(resp.toLowerCase())
            )
          )
          .concat(
            config.relevantExperience.filter(
              (relevant) =>
                !exp.responsibilities.some((existing) =>
                  existing.toLowerCase().includes(relevant.toLowerCase())
                )
            )
          )
          .slice(0, 4), // Limit to top 4 responsibilities
      }))
      .filter((exp) => exp.responsibilities.length > 0);
  }, [selectedJobRole, data.experience]);

  const getTailoredSummary = useMemo((): string => {
    return JOB_ROLE_CONFIGS[selectedJobRole].customSummary;
  }, [selectedJobRole]);

  const getTailoredContactTitle = useMemo((): string => {
    const roleMap: Record<JobRole, string> = {
      "fullstack-fe-heavy": "Full-Stack Developer (Frontend Heavy)",
      frontend: "Frontend Developer & UI Specialist",
      "ui-ux-design": "UI/UX Designer & Frontend Developer",
    };
    return roleMap[selectedJobRole];
  }, [selectedJobRole]);

  const handleDownloadDocx = async (): Promise<void> => {
    try {
      const tailoredData: ResumeData = {
        ...data,
        contact: {
          ...data.contact,
          title: getTailoredContactTitle,
        },
        summary: getTailoredSummary,
        skills: getTailoredSkills,
        experience: getTailoredExperience,
      };
      await generateResumeDocx(tailoredData);
    } catch (error) {
      console.error("Error downloading DOCX:", error);
      alert("Failed to download DOCX file. Please try again.");
    }
  };

  const handlePrint = (): void => {
    try {
      handlePrintResume();
    } catch (error) {
      console.error("Error printing resume:", error);
      alert("Failed to print resume. Please try again.");
    }
  };

  return (
    <div className="ats-resume-container">
      {/* Job Role Selector */}
      <div className="job-role-selector no-print mb-6 max-w-4xl mx-auto">
        <div className="bg-gray-50 p-4 rounded-lg border">
          <div className="flex items-center mb-3">
            <Briefcase size={20} className="mr-2 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-800">
              Tailor Resume for Job Role
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(Object.keys(JOB_ROLE_CONFIGS) as JobRole[]).map((role) => (
              <button
                key={role}
                onClick={() => setSelectedJobRole(role)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  selectedJobRole === role
                    ? "border-green-500 bg-green-50 text-green-800"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <div className="font-medium text-sm mb-1">
                  {JOB_ROLE_CONFIGS[role].title}
                </div>
                <div className="text-xs text-gray-600">
                  {JOB_ROLE_CONFIGS[role].description}
                </div>
              </button>
            ))}
          </div>
          <div className="mt-3 text-xs text-gray-500">
            Selected role will customize the summary, skills, and experience
            sections to match job requirements.
          </div>
        </div>
      </div>

      {/* Download Buttons */}
      {showDownloadButtons && (
        <div className="download-buttons no-print mb-6 flex gap-4 justify-center">
          <button
            onClick={handleDownloadDocx}
            className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-sm"
            aria-label="Download resume as DOCX file"
          >
            <Download size={18} className="mr-2" />
            Download DOCX
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm"
            aria-label="Print resume"
          >
            <Printer size={18} className="mr-2" />
            Print Resume
          </button>
        </div>
      )}

      {/* ATS-Optimized Resume Content */}
      <div className="ats-resume max-w-4xl mx-auto print:shadow-none print:max-w-none">
        {/* Header */}
        <header className="resume-header text-center border-b-2 border-gray-800 pb-4 mb-6 page-break-inside-avoid">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 print:text-2xl">
            {data.contact.name}
          </h1>
          <h2 className="text-xl text-gray-700 mb-3 print:text-lg">
            {getTailoredContactTitle}
          </h2>
          <div className="contact-info text-sm text-gray-600 space-y-1 print:text-xs">
            <div>{data.contact.location}</div>
            <div>
              {data.contact.phone} | {data.contact.email}
            </div>
            <div>{data.contact.github}</div>
            {data.contact.linkedin && <div>{data.contact.linkedin}</div>}
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mb-6 page-break-inside-avoid">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            PROFESSIONAL SUMMARY
          </h3>
          <p className="text-sm text-gray-800 leading-relaxed text-justify print:text-xs">
            {getTailoredSummary}
          </p>
        </section>

        {/* Skills */}
        <section className="mb-6 page-break-inside-avoid">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            SKILLS
          </h3>
          <div className="skills-grid">
            {getTailoredSkills.map((skillCategory, index) => (
              <div
                key={index}
                className="skill-category mb-3 page-break-inside-avoid"
              >
                <h4 className="font-semibold text-green-700 text-sm mb-1 print:text-xs">
                  {skillCategory.title}
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed print:text-xs">
                  {skillCategory.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mb-6">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            EXPERIENCE
          </h3>
          <div className="experience-list space-y-4 print:space-y-3">
            {getTailoredExperience.map((exp, index) => (
              <div
                key={index}
                className="experience-item page-break-inside-avoid"
              >
                <div className="exp-header flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-base text-gray-900 print:text-sm">
                    {exp.title}
                  </h4>
                  <span className="text-green-600 font-medium text-sm whitespace-nowrap ml-4 print:text-xs">
                    {exp.duration}
                  </span>
                </div>
                <p className="company-location text-green-700 font-medium mb-2 text-sm print:text-xs">
                  {exp.company} • {exp.location}
                </p>
                <ul className="responsibilities text-xs text-gray-700 space-y-1 print:text-xs">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex} className="leading-relaxed">
                      • {resp}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-6">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            EDUCATION
          </h3>
          <div className="education-list space-y-3 print:space-y-2">
            {data.education.map((edu, index) => (
              <div
                key={index}
                className="education-item page-break-inside-avoid"
              >
                <div className="edu-header flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-base text-gray-900 print:text-sm">
                    {edu.degree}
                  </h4>
                  <span className="text-green-600 font-medium text-sm whitespace-nowrap ml-4 print:text-xs">
                    {edu.duration}
                  </span>
                </div>
                <p className="institution text-green-700 font-medium text-sm mb-1 print:text-xs">
                  {edu.institution}
                </p>
                {(edu.grade || edu.status) && (
                  <p className="grade text-gray-600 text-xs print:text-xs">
                    {edu.grade || edu.status}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-6">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            CERTIFICATIONS
          </h3>
          <div className="certifications-list space-y-3 print:space-y-2">
            {data.certifications.map((cert, index) => (
              <div
                key={index}
                className="certification-item page-break-inside-avoid"
              >
                <div className="cert-header flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-base text-gray-900 print:text-sm">
                    {cert.name}
                  </h4>
                  <span className="text-green-600 font-medium text-sm whitespace-nowrap ml-4 print:text-xs">
                    {cert.year}
                  </span>
                </div>
                <p className="issuer text-green-700 font-medium text-sm mb-1 print:text-xs">
                  {cert.issuer}
                </p>
                {cert.description && (
                  <p className="description text-gray-600 text-xs print:text-xs">
                    {cert.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Additional Information */}
        <section className="mb-4 page-break-inside-avoid">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            ADDITIONAL INFORMATION
          </h3>
          <div className="additional-info grid grid-cols-1 gap-2">
            {data.additional.languages.length > 0 && (
              <div>
                <span className="font-semibold text-green-700 text-sm print:text-xs">
                  Languages:{" "}
                </span>
                <span className="text-xs text-gray-700 print:text-xs">
                  {data.additional.languages.join(", ")}
                </span>
              </div>
            )}
            {data.additional.interests.length > 0 && (
              <div>
                <span className="font-semibold text-green-700 text-sm print:text-xs">
                  Interests:{" "}
                </span>
                <span className="text-xs text-gray-700 print:text-xs">
                  {data.additional.interests.join(", ")}
                </span>
              </div>
            )}
            {data.additional.tools.length > 0 && (
              <div>
                <span className="font-semibold text-green-700 text-sm print:text-xs">
                  Tools:{" "}
                </span>
                <span className="text-xs text-gray-700 print:text-xs">
                  {data.additional.tools.join(", ")}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* References */}
        <footer className="text-center mt-6 pt-4 border-t border-gray-200 page-break-inside-avoid">
          <p className="text-xs text-gray-600 italic print:text-xs">
            References available upon request
          </p>
        </footer>
      </div>
    </div>
  );
};

export { ATSResume };
export type { JobRoleConfig };
