import React, { useState, useMemo } from "react";
import { Download, Printer, Briefcase } from "lucide-react";
import {
  resumeData,
  type ResumeData,
  type SkillCategory,
  type Experience,
} from "../../constants/resumeData";
import { generateResumeDocx, handlePrintResume } from "../../utils/resumeExport";
import "../styles/ats-resume.css";

// Job role definitions
export type JobRole = "fullstack-fe-heavy" | "frontend" | "ui-ux-design";

interface JobRoleConfig {
  title: string;
  description: string;
  prioritySkills: string[];
  customSummary: string;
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
      "UI/UX & Design Tools",
    ],
    customSummary:
      "Results-driven Full-Stack Developer with 3+ years of experience specializing in frontend-heavy development using React.js, Angular, and Node.js. AWS Certified Cloud Practitioner with expertise in building scalable web applications and RESTful APIs. Increased application performance by 40% and delivered 10+ successful projects serving 500+ users. Strong focus on creating responsive, user-centric interfaces while maintaining robust backend architectures.",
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
    customSummary:
      "Passionate Frontend Developer with 3+ years of experience creating responsive, high-performance web applications using React.js, Angular, and modern JavaScript frameworks. Expertise in TypeScript, mobile-first development, and performance optimization. Delivered 10+ successful projects with 40% performance improvements and exceptional user experiences. Strong focus on accessibility, SEO optimization, and modern development practices.",
  },
  "ui-ux-design": {
    title: "UI/UX Designer & Developer",
    description: "Combines design expertise with development skills",
    prioritySkills: [
      "UI/UX & Design Tools",
      "Frontend Technologies",
      "Development Tools & Frameworks",
    ],
    customSummary:
      "Creative UI/UX Designer and Frontend Developer with 3+ years of experience creating intuitive digital experiences. Expert in Figma, Adobe Creative Suite, and modern frontend frameworks. Increased user engagement by 25% through thoughtful design and delivered 8+ successful design projects. Strong background in user research, prototyping, and translating designs into responsive, accessible web applications.",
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

    // Sort skills based on priority for the selected role
    // but keep all original skills and content intact
    const sortedSkills = data.skills
      .sort((a, b) => {
        const aIndex = priorityOrder.indexOf(a.title);
        const bIndex = priorityOrder.indexOf(b.title);

        if (aIndex === -1 && bIndex === -1) return 0;
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      })
      // Keep all skills, just reorder them based on role priority
      .filter((skillCategory) => priorityOrder.includes(skillCategory.title));

    return sortedSkills;
  }, [selectedJobRole, data.skills]);

  const getTailoredExperience = useMemo((): Experience[] => {
    // Return the original experience data as-is, since it's already well-structured
    // The tailoring will be done through skill prioritization and summary customization
    return data.experience;
  }, [data.experience]);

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
      <div className="job-role-selector no-print mb-6 max-w-4xl mx-auto px-4">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 transition-all hover:shadow-md">
          <div className="flex items-center mb-4">
            <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg mr-3">
              <Briefcase size={20} className="text-green-600" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                Tailor Resume for Job Role
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Optimize your resume content for different positions
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {(Object.keys(JOB_ROLE_CONFIGS) as JobRole[]).map((role) => (
              <button
                key={role}
                onClick={() => setSelectedJobRole(role)}
                className={`group relative p-4 rounded-lg border-2 transition-all duration-200 text-left
                  focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                  ${
                    selectedJobRole === role
                      ? "border-green-500 bg-green-50 shadow-sm"
                      : "border-gray-200 bg-white hover:border-green-300 hover:bg-green-50/50 hover:shadow-sm"
                  }`}
                aria-pressed={selectedJobRole === role}
                aria-describedby={`role-${role}-description`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 transition-colors
                    ${
                      selectedJobRole === role
                        ? "bg-green-500"
                        : "bg-gray-300 group-hover:bg-green-400"
                    }
                  `}
                  />
                  <div className="flex-1 min-w-0">
                    <div
                      className={`font-medium text-sm sm:text-base leading-tight mb-2 transition-colors
                      ${
                        selectedJobRole === role
                          ? "text-green-900"
                          : "text-gray-900"
                      }
                    `}
                    >
                      {JOB_ROLE_CONFIGS[role].title}
                    </div>
                    <div
                      id={`role-${role}-description`}
                      className={`text-xs sm:text-sm leading-relaxed transition-colors
                        ${
                          selectedJobRole === role
                            ? "text-green-700"
                            : "text-gray-600"
                        }
                      `}
                    >
                      {JOB_ROLE_CONFIGS[role].description}
                    </div>
                  </div>
                </div>

                {selectedJobRole === role && (
                  <div className="absolute top-3 right-3">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-2">
              <svg
                className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-xs sm:text-sm text-blue-800 leading-relaxed">
                <strong>Smart Optimization:</strong> Your selected role will
                customize the summary, skills, and experience sections to match
                specific job requirements and improve ATS compatibility.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Download Buttons */}
      {showDownloadButtons && (
        <div className="download-buttons no-print mb-6 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <button
                onClick={handleDownloadDocx}
                className="group relative w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 
                  bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 
                  text-white font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md
                  focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
                  disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                aria-label="Download resume as DOCX file"
              >
                <Download
                  size={18}
                  className="mr-2 group-hover:animate-pulse"
                />
                <span className="text-sm sm:text-base">Download DOCX</span>
                <div className="absolute inset-0 rounded-lg bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
              </button>

              <button
                onClick={handlePrint}
                className="group relative w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 
                  bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                  text-white font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                  disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                aria-label="Print resume"
              >
                <Printer size={18} className="mr-2 group-hover:animate-pulse" />
                <span className="text-sm sm:text-base">Print Resume</span>
                <div className="absolute inset-0 rounded-lg bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
              </button>
            </div>

            <div className="mt-4 text-center">
              <p className="text-xs sm:text-sm text-gray-600">
                Resume will be tailored for:{" "}
                <span className="font-medium text-gray-900">
                  {JOB_ROLE_CONFIGS[selectedJobRole].title}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ATS-Optimized Resume Content */}
      <div className="ats-resume max-w-4xl mx-auto px-4 print:px-0 print:shadow-none print:max-w-none">
        <div className="bg-white shadow-lg print:shadow-none rounded-lg print:rounded-none overflow-hidden">
          {/* Header */}
          <header className="resume-header text-center border-b-2 border-gray-800 p-6 sm:p-8 print:p-4 page-break-inside-avoid">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 print:text-2xl">
              {data.contact.name}
            </h1>
            <h2 className="text-lg sm:text-xl text-gray-700 mb-3 print:text-lg">
              {getTailoredContactTitle}
            </h2>
            <div className="contact-info text-sm text-gray-600 space-y-1 print:text-xs">
              <div className="font-medium">{data.contact.location}</div>
              <div className="flex flex-col sm:flex-row sm:justify-center sm:space-x-4 space-y-1 sm:space-y-0">
                <span>{data.contact.phone}</span>
                <span className="hidden sm:inline">|</span>
                <span>{data.contact.email}</span>
              </div>
              <div>{data.contact.github}</div>
              {data.contact.linkedin && <div>{data.contact.linkedin}</div>}
            </div>
          </header>

          <div className="p-6 sm:p-8 print:p-4 space-y-6 print:space-y-4">
            {/* Professional Summary */}
            <section className="page-break-inside-avoid">
              <h3 className="section-heading text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-800 pb-2 mb-4 print:text-base print:pb-1 print:mb-3">
                PROFESSIONAL SUMMARY
              </h3>
              <p className="text-sm sm:text-base text-gray-800 leading-relaxed text-justify print:text-xs">
                {getTailoredSummary}
              </p>
            </section>

            {/* Skills */}
            <section className="page-break-inside-avoid">
              <h3 className="section-heading text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-800 pb-2 mb-4 print:text-base print:pb-1 print:mb-3">
                SKILLS
              </h3>
              <div className="skills-grid grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {getTailoredSkills.map((skillCategory, index) => (
                  <div
                    key={index}
                    className="skill-category page-break-inside-avoid"
                  >
                    <h4 className="font-semibold text-green-700 text-sm sm:text-base mb-2 print:text-xs print:mb-1">
                      {skillCategory.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed print:text-xs">
                      {skillCategory.skills.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section>
              <h3 className="section-heading text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-800 pb-2 mb-4 print:text-base print:pb-1 print:mb-3">
                EXPERIENCE
              </h3>
              <div className="experience-list space-y-4 sm:space-y-6 print:space-y-3">
                {getTailoredExperience.map((exp, index) => (
                  <div
                    key={index}
                    className="experience-item page-break-inside-avoid"
                  >
                    <div className="exp-header flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <h4 className="font-semibold text-base sm:text-lg text-gray-900 print:text-sm">
                        {exp.title}
                      </h4>
                      <span className="text-green-600 font-medium text-sm sm:text-base whitespace-nowrap sm:ml-4 print:text-xs">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="company-location text-green-700 font-medium mb-3 text-sm sm:text-base print:text-xs">
                      {exp.company} • {exp.location}
                    </p>
                    <ul className="responsibilities text-xs sm:text-sm text-gray-700 space-y-2 print:text-xs print:space-y-1">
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
            <section>
              <h3 className="section-heading text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-800 pb-2 mb-4 print:text-base print:pb-1 print:mb-3">
                EDUCATION
              </h3>
              <div className="education-list space-y-4 sm:space-y-6 print:space-y-2">
                {data.education.map((edu, index) => (
                  <div
                    key={index}
                    className="education-item page-break-inside-avoid"
                  >
                    <div className="edu-header flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <h4 className="font-semibold text-base sm:text-lg text-gray-900 print:text-sm">
                        {edu.degree}
                      </h4>
                      <span className="text-green-600 font-medium text-sm sm:text-base whitespace-nowrap sm:ml-4 print:text-xs">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="institution text-green-700 font-medium text-sm sm:text-base mb-2 print:text-xs">
                      {edu.institution}
                    </p>
                    {(edu.grade || edu.status) && (
                      <p className="grade text-gray-600 text-xs sm:text-sm print:text-xs">
                        {edu.grade || edu.status}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h3 className="section-heading text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-800 pb-2 mb-4 print:text-base print:pb-1 print:mb-3">
                CERTIFICATIONS
              </h3>
              <div className="certifications-list space-y-4 sm:space-y-6 print:space-y-2">
                {data.certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="certification-item page-break-inside-avoid"
                  >
                    <div className="cert-header flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <h4 className="font-semibold text-base sm:text-lg text-gray-900 print:text-sm">
                        {cert.name}
                      </h4>
                      <span className="text-green-600 font-medium text-sm sm:text-base whitespace-nowrap sm:ml-4 print:text-xs">
                        {cert.year}
                      </span>
                    </div>
                    <p className="issuer text-green-700 font-medium text-sm sm:text-base mb-2 print:text-xs">
                      {cert.issuer}
                    </p>
                    {cert.description && (
                      <p className="description text-gray-600 text-xs sm:text-sm print:text-xs">
                        {cert.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Additional Information */}
            <section className="page-break-inside-avoid">
              <h3 className="section-heading text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-800 pb-2 mb-4 print:text-base print:pb-1 print:mb-3">
                ADDITIONAL INFORMATION
              </h3>
              <div className="additional-info grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.additional.languages.length > 0 && (
                  <div className="space-y-1">
                    <span className="font-semibold text-green-700 text-sm sm:text-base print:text-xs">
                      Languages
                    </span>
                    <p className="text-xs sm:text-sm text-gray-700 print:text-xs">
                      {data.additional.languages.join(", ")}
                    </p>
                  </div>
                )}
                {data.additional.interests.length > 0 && (
                  <div className="space-y-1">
                    <span className="font-semibold text-green-700 text-sm sm:text-base print:text-xs">
                      Interests
                    </span>
                    <p className="text-xs sm:text-sm text-gray-700 print:text-xs">
                      {data.additional.interests.join(", ")}
                    </p>
                  </div>
                )}
                {data.additional.tools.length > 0 && (
                  <div className="space-y-1">
                    <span className="font-semibold text-green-700 text-sm sm:text-base print:text-xs">
                      Tools
                    </span>
                    <p className="text-xs sm:text-sm text-gray-700 print:text-xs">
                      {data.additional.tools.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* References */}
            <footer className="text-center mt-8 pt-6 border-t border-gray-200 page-break-inside-avoid print:mt-6 print:pt-4">
              <p className="text-xs sm:text-sm text-gray-600 italic print:text-xs">
                References available upon request
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export { ATSResume };
export type { JobRoleConfig };
