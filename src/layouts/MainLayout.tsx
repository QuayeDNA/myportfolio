import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { LeftSidebar } from "../components/LeftSidebar";
import { RightSidebar } from "../components/RightSidebar";
import { Toggle3DButton } from "../components/Toggle3DButton";
import { useGlobe3D } from "../contexts/Globe3DContext";
import { Menu, X, Printer, Download } from "lucide-react";
import { Document, Packer, Paragraph, TextRun, AlignmentType } from "docx";

// Resume data types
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
  icon?: React.ReactNode;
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

// Resume data
const resumeData: ResumeData = {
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
      skills: [
        "React.js, Angular, React Native, Electron",
        "Vite, TailwindCSS, Shadcn UI",
        "Prototyping, responsive design, cross-device compatibility",
      ],
    },
    {
      title: "Back-End / Databases",
      skills: ["Node.js, Express", "MySQL, MongoDB", "Java (for backend work)"],
    },
    {
      title: "CMS / Headless / Content Tools",
      skills: ["WordPress, StoryBlok, Contentful, Sanity"],
    },
    {
      title: "Cloud & Other Tools",
      skills: [
        "AWS services; AWS Certification – Cloud Practitioner",
        "Version control (Git), project tools (Jira, Confluence)",
        "Development workflow, deployment, debugging, performance optimization",
      ],
    },
    {
      title: "Soft Skills",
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

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { showGlobe, toggleGlobe } = useGlobe3D();

  const isProjectsPage = location.pathname === "/projects";
  const isResumePage = location.pathname === "/resume";

  const handlePrint = () => {
    window.print();
  };

  const handleSaveAsDocx = async () => {
    try {
      const data = resumeData;
      const doc = new Document({
        sections: [
          {
            properties: {},
            children: [
              // Header with contact info
              new Paragraph({
                children: [
                  new TextRun({
                    text: data.contact.name,
                    bold: true,
                    size: 32,
                  }),
                ],
                alignment: AlignmentType.CENTER,
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: data.contact.title,
                    size: 24,
                  }),
                ],
                alignment: AlignmentType.CENTER,
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${data.contact.location} | ${data.contact.phone} | ${data.contact.email} | ${data.contact.github}`,
                    size: 20,
                  }),
                ],
                alignment: AlignmentType.CENTER,
              }),
              new Paragraph({ text: "" }), // Empty line

              // Professional Summary
              new Paragraph({
                children: [
                  new TextRun({
                    text: "PROFESSIONAL SUMMARY",
                    bold: true,
                    size: 24,
                  }),
                ],
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: data.summary,
                    size: 20,
                  }),
                ],
              }),
              new Paragraph({ text: "" }),

              // Skills
              new Paragraph({
                children: [
                  new TextRun({
                    text: "SKILLS",
                    bold: true,
                    size: 24,
                  }),
                ],
              }),
              ...data.skills.flatMap((skillCategory) => [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: skillCategory.title,
                      bold: true,
                      size: 20,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: skillCategory.skills.join(", "),
                      size: 20,
                    }),
                  ],
                }),
                new Paragraph({ text: "" }),
              ]),

              // Experience
              new Paragraph({
                children: [
                  new TextRun({
                    text: "EXPERIENCE",
                    bold: true,
                    size: 24,
                  }),
                ],
              }),
              ...data.experience.flatMap((exp) => [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: exp.title,
                      bold: true,
                      size: 20,
                    }),
                    new TextRun({
                      text: ` - ${exp.duration}`,
                      size: 20,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text:
                        exp.company +
                        (exp.location ? " • " + exp.location : ""),
                      size: 20,
                    }),
                  ],
                }),
                ...exp.responsibilities.map(
                  (resp: any) =>
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `• ${resp}`,
                          size: 20,
                        }),
                      ],
                    })
                ),
                new Paragraph({ text: "" }),
              ]),

              // Education
              new Paragraph({
                children: [
                  new TextRun({
                    text: "EDUCATION",
                    bold: true,
                    size: 24,
                  }),
                ],
              }),
              ...data.education
                .map((edu) => [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: edu.degree,
                        bold: true,
                        size: 20,
                      }),
                      new TextRun({
                        text: ` - ${edu.duration}`,
                        size: 20,
                      }),
                    ],
                  }),
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: edu.institution,
                        size: 20,
                      }),
                    ],
                  }),
                  ...(edu.grade || edu.status
                    ? [
                        new Paragraph({
                          children: [
                            new TextRun({
                              text: edu.grade || edu.status || "",
                              size: 20,
                            }),
                          ],
                        }),
                      ]
                    : []),
                  new Paragraph({ text: "" }),
                ])
                .flat(),

              // Certifications
              new Paragraph({
                children: [
                  new TextRun({
                    text: "CERTIFICATIONS",
                    bold: true,
                    size: 24,
                  }),
                ],
              }),
              ...data.certifications
                .map((cert) => [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: cert.name,
                        bold: true,
                        size: 20,
                      }),
                      new TextRun({
                        text: ` - ${cert.year}`,
                        size: 20,
                      }),
                    ],
                  }),
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: cert.issuer,
                        size: 20,
                      }),
                    ],
                  }),
                  ...(cert.description
                    ? [
                        new Paragraph({
                          children: [
                            new TextRun({
                              text: cert.description,
                              size: 20,
                            }),
                          ],
                        }),
                      ]
                    : []),
                  new Paragraph({ text: "" }),
                ])
                .flat(),

              // Additional Information
              new Paragraph({
                children: [
                  new TextRun({
                    text: "ADDITIONAL INFORMATION",
                    bold: true,
                    size: 24,
                  }),
                ],
              }),
              ...(data.additional.languages.length > 0
                ? [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `Languages: ${data.additional.languages.join(
                            ", "
                          )}`,
                          size: 20,
                        }),
                      ],
                    }),
                  ]
                : []),
              ...(data.additional.interests.length > 0
                ? [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `Interests: ${data.additional.interests.join(
                            ", "
                          )}`,
                          size: 20,
                        }),
                      ],
                    }),
                  ]
                : []),
              ...(data.additional.tools.length > 0
                ? [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `Tools: ${data.additional.tools.join(", ")}`,
                          size: 20,
                        }),
                      ],
                    }),
                  ]
                : []),
              new Paragraph({
                children: [
                  new TextRun({
                    text: "References available upon request",
                    italics: true,
                    size: 20,
                  }),
                ],
                alignment: AlignmentType.CENTER,
              }),
            ],
          },
        ],
      });

      const blob = await Packer.toBlob(doc);

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${data.contact.name.replace(/\s+/g, "_")}_Resume.docx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating DOCX:", error);
      alert("Error generating DOCX file. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Mobile Menu Button - Hidden when printing */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="print:hidden fixed top-4 left-4 z-50 lg:hidden bg-green-600 p-3 rounded-xl text-white hover:bg-green-700 transition-all duration-200 shadow-xl border border-green-500"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile 3D Toggle Button - Hidden when printing */}
      {isProjectsPage && (
        <div className="print:hidden fixed top-4 right-4 z-50 lg:hidden">
          <Toggle3DButton
            showGlobe={showGlobe}
            onToggle={toggleGlobe}
            isMobile={true}
          />
        </div>
      )}

      {/* Mobile Overlay - Hidden when printing */}
      {isMobileMenuOpen && (
        <button
          className="print:hidden fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Left Sidebar - Hidden when printing */}
      <div
        className={`
        print:hidden
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 
        fixed
        w-80 md:w-72 sm:w-64
        bg-gradient-to-b from-green-800 to-green-900 
        h-screen 
        z-40 
        transition-transform duration-300 ease-in-out
        overflow-y-auto
      `}
      >
        <LeftSidebar onClose={() => setIsMobileMenuOpen(false)} />
      </div>

      {/* Main Content Area - Full width when printing */}
      <div className="flex-1 lg:ml-80 lg:mr-20 print:ml-0 print:mr-0">
        <main className="min-h-screen overflow-y-auto pt-16 lg:pt-0 print:pt-0">
          {children}
        </main>

        {/* Resume Action Buttons - Only show on resume page and hidden when printing */}
        {isResumePage && (
          <div className="print:hidden fixed top-4 right-4 z-50 flex space-x-2">
            <button
              onClick={handleSaveAsDocx}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg transition-colors"
            >
              <Download size={18} />
              <span>Save as DOCX</span>
            </button>
            <button
              onClick={handlePrint}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg transition-colors"
            >
              <Printer size={18} />
              <span>Print Resume</span>
            </button>
          </div>
        )}
      </div>

      {/* Right Sidebar - Hidden when printing */}
      <div className="print:hidden hidden lg:block fixed right-0 w-20 bg-gray-800 border-l border-gray-700 h-screen z-30">
        <RightSidebar />
      </div>

      {/* Mobile Bottom Navigation - Hidden when printing */}
      <div className="print:hidden lg:hidden fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-40">
        <RightSidebar isMobile />
      </div>

      {/* Print Styles - Remove headers/footers */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              @page {
                size: A4;
                margin: 0.5in;
                /* Remove all headers and footers */
                @top-left { content: none; }
                @top-center { content: none; }
                @top-right { content: none; }
                @bottom-left { content: none; }
                @bottom-center { content: none; }
                @bottom-right { content: none; }
              }
              
              /* Additional print optimizations */
              * {
                -webkit-print-color-adjust: exact !important;
                color-adjust: exact !important;
              }
              
              body {
                margin: 0;
                padding: 0;
              }
              
              /* Hide all potential header/footer content */
              header, footer, nav, .header, .footer, .navigation {
                display: none !important;
              }
            }
          `,
        }}
      />
    </div>
  );
};
