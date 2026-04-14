import React, { useState } from "react";
import { Phone, Mail, Github, MapPin, FileText, Eye } from "lucide-react";
import { useSiteDataContext } from "../../contexts/old/SiteDataContext";
import type { ResumeData } from "../../constants/resumeData";
import { ATSResume } from "../../components/old/ATSResume";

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

interface ResumeProps {
  data?: ResumeData;
  maxExperienceItems?: number;
  maxSkillCategories?: number;
}

const ResumePage: React.FC<ResumeProps> = ({
  data: dataProp,
  maxExperienceItems = 6,
  maxSkillCategories = 6,
}) => {
  const { resumeData } = useSiteDataContext();
  const data = dataProp ?? resumeData;
  const [showATSView, setShowATSView] = useState(false);

  // Summarize content if needed
  const summarizedExperience = summarizeContent(
    data.experience,
    maxExperienceItems
  );
  const summarizedSkills = summarizeContent(data.skills, maxSkillCategories);

  // Toggle between regular and ATS-friendly view
  const toggleATSView = () => {
    setShowATSView(!showATSView);
  };

  // If ATS view is selected, render the ATS-friendly component
  if (showATSView) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        {/* View Toggle */}
        <div className="max-w-4xl mx-auto mb-6 px-4">
          <button
            onClick={toggleATSView}
            className="inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors shadow-sm"
            aria-label="Switch back to regular resume view"
          >
            <Eye size={18} className="mr-2" />
            Switch to Regular View
          </button>
        </div>

        <ATSResume data={data} showDownloadButtons={true} />
      </div>
    );
  }

  return (
    <>
      {/* View Toggle */}
      <div className="max-w-4xl mx-auto mb-6 px-4 pt-8">
        <button
          onClick={toggleATSView}
          className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-sm"
          aria-label="Switch to ATS-friendly resume view with download options"
        >
          <FileText size={18} className="mr-2" />
          ATS-Friendly View & Download
        </button>
      </div>

      <div className="print:w-full print:h-auto print:m-0 print:p-0 print:shadow-none max-w-4xl mx-auto bg-white shadow-lg print:max-w-none">
        {/* Resume Header - Always on first page */}
        <div className="bg-gradient-to-r from-green-800 to-green-900 text-white p-6 print:bg-white print:text-black print:p-4 print:border-b-2 print:border-green-800 page-break-inside-avoid">
          <div className="flex items-start space-x-6 print:space-x-4">
            {/* Profile Image */}
            {data.contact.profileImage && (
              <div className="w-24 h-24 print:w-20 print:h-20 rounded-full overflow-hidden border-4 border-green-400 print:border-green-800 shadow-lg print:shadow-none flex-shrink-0">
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
              <h1 className="text-3xl print:text-2xl font-bold mb-1 print:text-green-800">
                {data.contact.name}
              </h1>
              <p className="text-green-200 print:text-green-700 text-base print:text-sm mb-3">
                {data.contact.title}
              </p>

              {/* Contact Info Grid */}
              <div className="grid grid-cols-2 gap-1 text-xs print:text-xs print:text-gray-700">
                <div className="flex items-center space-x-2">
                  <MapPin
                    size={14}
                    className="text-green-300 print:text-green-600 flex-shrink-0"
                  />
                  <span className="truncate">{data.contact.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone
                    size={14}
                    className="text-green-300 print:text-green-600 flex-shrink-0"
                  />
                  <span>{data.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail
                    size={14}
                    className="text-green-300 print:text-green-600 flex-shrink-0"
                  />
                  <span className="truncate">{data.contact.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Github
                    size={14}
                    className="text-green-300 print:text-green-600 flex-shrink-0"
                  />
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
              {summarizedSkills.map((skillCategory) => (
                <div
                  key={skillCategory.title}
                  className="page-break-inside-avoid"
                >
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
                          | undefined
                      ) => (
                        <li key={String(skill)}>• {skill}</li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="page-break-inside-avoid">
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              EXPERIENCE
            </h2>

            <div className="space-y-4 print:space-y-3">
              {summarizedExperience.map((exp) => (
                <div
                  key={exp.title}
                  className="border-l-4 border-green-600 pl-3 page-break-inside-avoid experience-item"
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
                          | undefined
                      ) => (
                        <li key={String(resp)}>• {resp}</li>
                      )
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="page-break-inside-avoid">
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              EDUCATION
            </h2>

            <div className="space-y-3 print:space-y-2">
              {data.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="border-l-4 border-green-600 pl-3 page-break-inside-avoid education-item"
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
          <section className="page-break-inside-avoid">
            <h2 className="text-lg print:text-base font-bold text-green-800 border-b-2 border-green-800 pb-1 mb-3">
              CERTIFICATIONS
            </h2>

            <div className="space-y-3 print:space-y-2">
              {data.certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="border-l-4 border-green-600 pl-3 page-break-inside-avoid certification-item"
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

              /* Hide browser's default print headers and footers */
              @page { 
                margin-top: 0.5in; 
                margin-bottom: 0.5in; 
              }

              /* Ensure sections don't break in the middle */
              .page-break-inside-avoid {
                page-break-inside: avoid;
                break-inside: avoid;
              }

              /* Force page breaks before major sections when needed */
              section {
                page-break-inside: avoid;
                break-inside: avoid;
              }

              /* Ensure experience items don't break */
              .experience-item,
              .education-item,
              .certification-item {
                page-break-inside: avoid;
                break-inside: avoid;
              }

              /* Print-specific background and text colors */
              .print\\:bg-white { background-color: white !important; }
              .print\\:text-black { color: black !important; }
              .print\\:text-green-800 { color: #166534 !important; }
              .print\\:text-green-700 { color: #15803d !important; }
              .print\\:text-green-600 { color: #16a34a !important; }
              .print\\:text-gray-700 { color: #374151 !important; }
              .print\\:border-b-2 { border-bottom-width: 2px !important; }
              .print\\:border-green-800 { border-color: #166534 !important; }
              .print\\:shadow-none { box-shadow: none !important; }
              .print\\:space-x-4 > * + * { margin-left: 1rem !important; }

              .print\\:w-full { width: 100% !important; }
              .print\\:h-auto { height: auto !important; }
              .print\\:m-0 { margin: 0 !important; }
              .print\\:p-0 { padding: 0 !important; }
              .print\\:p-4 { padding: 1rem !important; }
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
            }
          `,
        }}
      />
    </>
  );
};

export { ResumePage };
