import React from "react";
import {
  Phone,
  Mail,
  Github,
  MapPin,
  Award,
  Briefcase,
  Code,
  Cloud,
  Users,
  Printer,
} from "lucide-react";

// Type definitions for resume data
interface ContactInfo {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  profileImage?: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

interface Education {
  degree: string;
  institution: string;
  duration: string;
  grade?: string;
  status?: string;
}

interface Certification {
  name: string;
  issuer: string;
  year: string;
  description?: string;
}

interface AdditionalInfo {
  languages: string[];
  interests: string[];
  tools: string[];
}

interface ResumeData {
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  additional: AdditionalInfo;
}

// Content summarization utility
const summarizeContent = (items: any[], maxItems: number = 6): any[] => {
  if (items.length <= maxItems) return items;

  const summarized = items.slice(0, maxItems - 1);
  const remaining = items.length - maxItems + 1;

  if (items[0].responsibilities) {
    // For experience items
    summarized.push({
      ...items[maxItems - 1],
      title: `${items[maxItems - 1].title} (+${remaining} more positions)`,
      responsibilities: items[maxItems - 1].responsibilities.slice(0, 2),
    });
  } else if (items[0].skills) {
    // For skill categories
    const lastCategory = items[maxItems - 1];
    summarized.push({
      ...lastCategory,
      title: `${lastCategory.title} (+${remaining} more categories)`,
      skills: lastCategory.skills.slice(0, 3),
    });
  } else {
    // For other arrays
    summarized.push({
      ...items[maxItems - 1],
      note: `(+${remaining} additional items)`,
    });
  }

  return summarized;
};

// Default resume data
const defaultResumeData: ResumeData = {
  contact: {
    name: "QUAYE DAVID NII AYITEY",
    title: "Front-End-Heavy Full-Stack Developer & Designer",
    location: "Greater Accra, Accra, Ghana",
    phone: "+233 59 207 8372",
    email: "quayedavid245@gmail.com",
    github: "QuayeDNA",
    profileImage: "/assets/profile.png",
  },
  summary:
    "Highly motivated Front-End-Heavy Full-Stack Developer & Designer with hands-on experience using modern frameworks/libraries (React.js, Angular, React Native, Electron, Vite) and UI tools (TailwindCSS, Shadcn UI). Well versed also in backend development (Node.js, Express, MySQL, MongoDB, Java) and content management systems (WordPress, StoryBlok, Contentful, Sanity). Certified AWS Cloud Practitioner, with strong problem-solving, collaboration, and teaching experience. Pursuing greater challenges in web and app development, especially where front-end design/UX is central.",
  skills: [
    {
      title: "Front-End / UI / Libraries / Frameworks",
      icon: <Code size={18} className="mr-2" />,
      skills: [
        "React.js, Angular, React Native, Electron",
        "Vite, TailwindCSS, Shadcn UI",
        "Prototyping, responsive design, cross-device compatibility",
      ],
    },
    {
      title: "Back-End / Databases",
      icon: <Briefcase size={18} className="mr-2" />,
      skills: ["Node.js, Express", "MySQL, MongoDB", "Java (for backend work)"],
    },
    {
      title: "CMS / Headless / Content Tools",
      icon: <Cloud size={18} className="mr-2" />,
      skills: ["WordPress, StoryBlok, Contentful, Sanity"],
    },
    {
      title: "Cloud & Other Tools",
      icon: <Award size={18} className="mr-2" />,
      skills: [
        "AWS services; AWS Certification – Cloud Practitioner",
        "Version control (Git), project tools (Jira, Confluence)",
        "Development workflow, deployment, debugging, performance optimization",
      ],
    },
    {
      title: "Soft Skills",
      icon: <Users size={18} className="mr-2" />,
      skills: [
        "Teaching / mentoring (TA experience)",
        "Clear communication, teamwork",
        "Attention to detail & user experience",
        "Adaptability & ongoing learning",
      ],
    },
  ],
  experience: [
    {
      title: "Teaching Assistant, Software Engineering",
      company: "IPMC",
      location: "Accra, Ghana",
      duration: "2022-2023",
      responsibilities: [
        "Assisted in teaching software engineering courses",
        "Provided support to students, graded work/assignments, helped clarify concepts with both design & backend aspects",
      ],
    },
    {
      title: "React Native Developer (Freelancer)",
      company: "IT Department, Takoradi Technical University",
      location: "Takoradi, Ghana",
      duration: "2023-2024",
      responsibilities: [
        'Developed "Campus Guide App" using React Native',
        "Implemented UI features, connected app front-end to backend data/APIs; ensured usability and performance",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Amalitech Ghana",
      location: "Takoradi, Ghana",
      duration: "Present",
      responsibilities: [
        "Worked largely on front-end using Angular, React, and various CMS tools",
        "Collaborated using Jira and Confluence",
        "Focused on designing and implementing clean, responsive user interfaces and integrating content via CMS",
      ],
    },
  ],
  education: [
    {
      degree: "Higher National Diploma in Information Technology",
      institution: "Takoradi Technical University (TTU)",
      duration: "2021-2024",
      grade: "Second Class Upper",
    },
    {
      degree: "Bachelor's Degree in Information Technology",
      institution: "Takoradi Technical University (TTU)",
      duration: "2024-2025",
      status: "In Progress",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2025",
      description: "Public badge: Credly – AWS Certified Cloud Practitioner",
    },
    {
      name: "Python Essentials",
      issuer: "Cisco Networking Academy",
      year: "Completed",
    },
  ],
  additional: {
    languages: ["English (fluent)"],
    interests: [
      "UI/UX design",
      "front-end performance optimization",
      "exploring new frameworks and libraries",
    ],
    tools: ["Git", "Jira", "Confluence", "etc."],
  },
};

interface ResumeProps {
  data?: ResumeData;
  showPrintButton?: boolean;
  maxExperienceItems?: number;
  maxSkillCategories?: number;
}

const ResumePage: React.FC<ResumeProps> = ({
  data = defaultResumeData,
  showPrintButton = false,
  maxExperienceItems = 6,
  maxSkillCategories = 6,
}) => {
  const handlePrint = () => {
    window.print();
  };

  // Summarize content if needed
  const summarizedExperience = summarizeContent(
    data.experience,
    maxExperienceItems
  );
  const summarizedSkills = summarizeContent(data.skills, maxSkillCategories);

  return (
    <>
      {/* Print Button - Only show if explicitly enabled and hidden when printing */}
      {showPrintButton && (
        <div className="print:hidden fixed top-4 right-4 z-50">
          <button
            onClick={handlePrint}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg transition-colors"
          >
            <Printer size={18} />
            <span>Print Resume</span>
          </button>
        </div>
      )}

      {/* A4 Print Container */}
      <div className="print:w-full print:h-auto print:m-0 print:p-0 print:shadow-none max-w-4xl mx-auto bg-white shadow-lg print:max-w-none">
        {/* Resume Header - Always on first page */}
        <div className="bg-gradient-to-r from-green-800 to-green-900 text-white p-6 print:p-4 page-break-inside-avoid">
          <div className="flex items-start space-x-6">
            {/* Profile Image */}
            {data.contact.profileImage && (
              <div className="w-24 h-24 print:w-20 print:h-20 rounded-full overflow-hidden border-4 border-green-400 shadow-lg flex-shrink-0">
                <img
                  src={data.contact.profileImage}
                  alt={data.contact.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            {/* Header Info */}
            <div className="flex-1">
              <h1 className="text-3xl print:text-2xl font-bold mb-1">
                {data.contact.name}
              </h1>
              <p className="text-green-200 text-base print:text-sm mb-3">
                {data.contact.title}
              </p>

              {/* Contact Info Grid */}
              <div className="grid grid-cols-2 gap-1 text-xs print:text-xs">
                <div className="flex items-center space-x-2">
                  <MapPin size={14} className="text-green-300 flex-shrink-0" />
                  <span className="truncate">{data.contact.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={14} className="text-green-300 flex-shrink-0" />
                  <span>{data.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={14} className="text-green-300 flex-shrink-0" />
                  <span className="truncate">{data.contact.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Github size={14} className="text-green-300 flex-shrink-0" />
                  <span>{data.contact.github}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resume Content */}
        <div className="p-6 print:p-4 space-y-6 print:space-y-4">
          {/* Professional Summary */}
          <section className="page-break-inside-avoid">
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-700 text-sm print:text-xs leading-relaxed">
              {data.summary}
            </p>
          </section>

          {/* Skills */}
          <section className="page-break-inside-avoid">
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              SKILLS
            </h2>

            <div className="grid grid-cols-2 print:grid-cols-2 gap-4 print:gap-3">
              {summarizedSkills.map((skillCategory, index) => (
                <div key={index} className="page-break-inside-avoid">
                  <h3 className="font-semibold text-green-700 mb-2 text-sm print:text-xs flex items-center">
                    {skillCategory.icon}
                    <span className="truncate">{skillCategory.title}</span>
                  </h3>
                  <ul className="text-gray-700 space-y-1 text-xs print:text-xs">
                    {skillCategory.skills.map(
                      (
                        skill:
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | React.ReactPortal
                          | Promise<
                              | string
                              | number
                              | bigint
                              | boolean
                              | React.ReactPortal
                              | React.ReactElement<
                                  unknown,
                                  string | React.JSXElementConstructor<any>
                                >
                              | Iterable<React.ReactNode>
                              | null
                              | undefined
                            >
                          | null
                          | undefined,
                        skillIndex: React.Key | null | undefined
                      ) => (
                        <li key={skillIndex}>• {skill}</li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              EXPERIENCE
            </h2>

            <div className="space-y-4 print:space-y-3">
              {summarizedExperience.map((exp, index) => (
                <div
                  key={index}
                  className="border-l-4 border-green-600 pl-3 page-break-inside-avoid"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-base print:text-sm text-gray-800">
                      {exp.title}
                    </h3>
                    <span className="text-green-600 font-medium text-sm print:text-xs">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-green-700 font-medium mb-2 text-sm print:text-xs">
                    {exp.company}
                    {exp.location && ` • ${exp.location}`}
                  </p>
                  <ul className="text-gray-700 space-y-1 text-xs print:text-xs">
                    {exp.responsibilities.map(
                      (
                        resp:
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | React.ReactPortal
                          | Promise<
                              | string
                              | number
                              | bigint
                              | boolean
                              | React.ReactPortal
                              | React.ReactElement<
                                  unknown,
                                  string | React.JSXElementConstructor<any>
                                >
                              | Iterable<React.ReactNode>
                              | null
                              | undefined
                            >
                          | null
                          | undefined,
                        respIndex: React.Key | null | undefined
                      ) => (
                        <li key={respIndex}>• {resp}</li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              EDUCATION
            </h2>

            <div className="space-y-3 print:space-y-2">
              {data.education.map((edu, index) => (
                <div
                  key={index}
                  className="border-l-4 border-green-600 pl-3 page-break-inside-avoid"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-base print:text-sm text-gray-800">
                      {edu.degree}
                    </h3>
                    <span className="text-green-600 font-medium text-sm print:text-xs">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-green-700 font-medium mb-1 text-sm print:text-xs">
                    {edu.institution}
                  </p>
                  {(edu.grade || edu.status) && (
                    <p className="text-gray-600 text-xs print:text-xs">
                      {edu.grade || edu.status}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              CERTIFICATIONS
            </h2>

            <div className="space-y-3 print:space-y-2">
              {data.certifications.map((cert, index) => (
                <div
                  key={index}
                  className="border-l-4 border-green-600 pl-3 page-break-inside-avoid"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-base print:text-sm text-gray-800">
                      {cert.name}
                    </h3>
                    <span className="text-green-600 font-medium text-sm print:text-xs">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-green-700 font-medium text-sm print:text-xs">
                    {cert.issuer}
                  </p>
                  {cert.description && (
                    <p className="text-gray-600 text-xs print:text-xs mt-1">
                      {cert.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Additional Information */}
          <section className="page-break-inside-avoid">
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              ADDITIONAL INFORMATION
            </h2>

            <div className="grid grid-cols-3 print:grid-cols-3 gap-4 print:gap-3">
              {data.additional.languages.length > 0 && (
                <div>
                  <h3 className="font-semibold text-green-700 mb-1 text-sm print:text-xs">
                    Languages
                  </h3>
                  <p className="text-gray-700 text-xs print:text-xs">
                    {data.additional.languages.join(", ")}
                  </p>
                </div>
              )}

              {data.additional.interests.length > 0 && (
                <div>
                  <h3 className="font-semibold text-green-700 mb-1 text-sm print:text-xs">
                    Interests
                  </h3>
                  <p className="text-gray-700 text-xs print:text-xs">
                    {data.additional.interests.join(", ")}
                  </p>
                </div>
              )}

              {data.additional.tools.length > 0 && (
                <div>
                  <h3 className="font-semibold text-green-700 mb-1 text-sm print:text-xs">
                    Tools
                  </h3>
                  <p className="text-gray-700 text-xs print:text-xs">
                    {data.additional.tools.join(", ")}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 print:mt-2">
              <p className="text-gray-600 text-xs print:text-xs italic text-center">
                References available upon request
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Enhanced Print Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              * {
                -webkit-print-color-adjust: exact !important;
                color-adjust: exact !important;
              }
              
              @page {
                size: A4;
                margin: 0.5in;
              }
              
              body {
                margin: 0;
                padding: 0;
              }
              
              .page-break-inside-avoid {
                page-break-inside: avoid;
                break-inside: avoid;
              }
              
              .print\\:w-full { width: 100% !important; }
              .print\\:h-auto { height: auto !important; }
              .print\\:m-0 { margin: 0 !important; }
              .print\\:p-0 { padding: 0 !important; }
              .print\\:p-4 { padding: 1rem !important; }
              .print\\:shadow-none { box-shadow: none !important; }
              .print\\:max-w-none { max-width: none !important; }
              .print\\:text-xs { font-size: 0.75rem !important; line-height: 1rem !important; }
              .print\\:text-sm { font-size: 0.875rem !important; line-height: 1.25rem !important; }
              .print\\:text-base { font-size: 1rem !important; line-height: 1.5rem !important; }
              .print\\:text-2xl { font-size: 1.5rem !important; line-height: 2rem !important; }
              .print\\:space-y-2 > * + * { margin-top: 0.5rem !important; }
              .print\\:space-y-3 > * + * { margin-top: 0.75rem !important; }
              .print\\:space-y-4 > * + * { margin-top: 1rem !important; }
              .print\\:gap-3 { gap: 0.75rem !important; }
              .print\\:mt-2 { margin-top: 0.5rem !important; }
              .print\\:w-20 { width: 5rem !important; }
              .print\\:h-20 { height: 5rem !important; }
              .print\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
              .print\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
              .print\\:hidden { display: none !important; }
            }
          `,
        }}
      />
    </>
  );
};

export { ResumePage };
