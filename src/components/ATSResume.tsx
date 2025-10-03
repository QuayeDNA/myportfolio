import React from "react";
import { Download, Printer } from "lucide-react";
import { resumeData, type ResumeData } from "../constants/resumeData";
import { generateResumeDocx, handlePrintResume } from "../utils/resumeExport";
import "../styles/ats-resume.css";

interface ATSResumeProps {
  data?: ResumeData;
  showDownloadButtons?: boolean;
}

const ATSResume: React.FC<ATSResumeProps> = ({
  data = resumeData,
  showDownloadButtons = true,
}) => {
  const handleDownloadDocx = async (): Promise<void> => {
    try {
      await generateResumeDocx(data);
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
      <div className="ats-resume max-w-4xl mx-auto bg-white shadow-lg print:shadow-none print:max-w-none">
        {/* Header */}
        <header className="resume-header text-center border-b-2 border-gray-800 pb-4 mb-6 page-break-inside-avoid">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 print:text-2xl">
            {data.contact.name}
          </h1>
          <h2 className="text-xl text-gray-700 mb-3 print:text-lg">
            {data.contact.title}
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
            {data.summary}
          </p>
        </section>

        {/* Skills */}
        <section className="mb-6 page-break-inside-avoid">
          <h3 className="section-heading text-lg font-bold text-gray-900 border-b border-gray-800 pb-1 mb-3 print:text-base">
            SKILLS
          </h3>
          <div className="skills-grid">
            {data.skills.map((skillCategory, index) => (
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
            {data.experience.map((exp, index) => (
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
