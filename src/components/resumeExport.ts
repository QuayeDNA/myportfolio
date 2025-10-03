import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
} from "docx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ResumeData {
  contact: {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    github: string;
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
}

// Generate professionally formatted DOCX
export async function generateProfessionalDocx(
  resumeData: ResumeData,
  variant: string
): Promise<void> {
  const doc = new Document({
    styles: {
      default: {
        heading1: {
          run: {
            size: 32,
            bold: true,
            color: "2563eb",
          },
          paragraph: {
            spacing: { after: 300 },
          },
        },
        heading2: {
          run: {
            size: 24,
            bold: true,
            color: "059669",
          },
          paragraph: {
            spacing: { before: 200, after: 150 },
            border: {
              bottom: {
                color: "059669",
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          },
        },
      },
    },
    sections: [
      {
        properties: {},
        children: [
          // Header
          new Paragraph({
            children: [
              new TextRun({
                text: resumeData.contact.name,
                bold: true,
                size: 36,
                color: "1f2937",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: resumeData.contact.title,
                size: 24,
                color: "4b5563",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),

          // Contact Information Table
          new Table({
            width: {
              size: 100,
              type: WidthType.PERCENTAGE,
            },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              insideHorizontal: { style: BorderStyle.NONE },
              insideVertical: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `📍 ${resumeData.contact.location}`,
                            size: 20,
                          }),
                        ],
                      }),
                    ],
                    width: { size: 50, type: WidthType.PERCENTAGE },
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `📧 ${resumeData.contact.email}`,
                            size: 20,
                          }),
                        ],
                      }),
                    ],
                    width: { size: 50, type: WidthType.PERCENTAGE },
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `📱 ${resumeData.contact.phone}`,
                            size: 20,
                          }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `🔗 ${resumeData.contact.github}`,
                            size: 20,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ text: "" }), // Spacer

          // Professional Summary
          new Paragraph({
            children: [
              new TextRun({
                text: "PROFESSIONAL SUMMARY",
                bold: true,
                size: 24,
                color: "059669",
              }),
            ],
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: resumeData.summary,
                size: 22,
              }),
            ],
            spacing: { after: 200 },
          }),

          // Skills
          new Paragraph({
            children: [
              new TextRun({
                text: "CORE COMPETENCIES",
                bold: true,
                size: 24,
                color: "059669",
              }),
            ],
            heading: HeadingLevel.HEADING_2,
          }),

          // Frontend Skills
          new Paragraph({
            children: [
              new TextRun({
                text: "Frontend Technologies: ",
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: resumeData.skills.frontend.join(" • "),
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          }),

          // Backend Skills
          new Paragraph({
            children: [
              new TextRun({
                text: "Backend & Databases: ",
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: resumeData.skills.backend.join(" • "),
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          }),

          // Design Skills
          new Paragraph({
            children: [
              new TextRun({
                text: "Design & Tools: ",
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: resumeData.skills.design.join(" • "),
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          }),

          // Development Tools
          new Paragraph({
            children: [
              new TextRun({
                text: "Development Tools: ",
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: resumeData.skills.tools.join(" • "),
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          }),

          // Cloud & CMS
          new Paragraph({
            children: [
              new TextRun({
                text: "Cloud & CMS: ",
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: resumeData.skills.cloud.join(" • "),
                size: 20,
              }),
            ],
            spacing: { after: 200 },
          }),

          // Experience
          new Paragraph({
            children: [
              new TextRun({
                text: "PROFESSIONAL EXPERIENCE",
                bold: true,
                size: 24,
                color: "059669",
              }),
            ],
            heading: HeadingLevel.HEADING_2,
          }),

          // Experience entries
          ...resumeData.experience.flatMap((exp) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: exp.title,
                  bold: true,
                  size: 22,
                }),
                new TextRun({
                  text: ` | ${exp.company}`,
                  size: 22,
                  color: "059669",
                }),
                new TextRun({
                  text: ` | ${exp.duration}`,
                  size: 20,
                  italics: true,
                }),
              ],
              spacing: { after: 100 },
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: exp.location,
                  size: 20,
                  color: "6b7280",
                }),
              ],
              spacing: { after: 100 },
            }),
            ...exp.achievements.map(
              (achievement) =>
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `• ${achievement}`,
                      size: 20,
                    }),
                  ],
                  spacing: { after: 50 },
                })
            ),
            new Paragraph({ text: "" }), // Spacer between experiences
          ]),

          // Education
          new Paragraph({
            children: [
              new TextRun({
                text: "EDUCATION",
                bold: true,
                size: 24,
                color: "059669",
              }),
            ],
            heading: HeadingLevel.HEADING_2,
          }),

          ...resumeData.education.flatMap((edu) => [
            new Paragraph({
              children: [
                new TextRun({
                  text: edu.degree,
                  bold: true,
                  size: 22,
                }),
                new TextRun({
                  text: ` | ${edu.duration}`,
                  size: 20,
                  italics: true,
                }),
              ],
              spacing: { after: 50 },
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: edu.institution,
                  size: 20,
                  color: "059669",
                }),
              ],
              spacing: { after: 100 },
            }),
            ...(edu.grade || edu.status
              ? [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: edu.grade || edu.status || "",
                        size: 20,
                        color: "6b7280",
                      }),
                    ],
                    spacing: { after: 100 },
                  }),
                ]
              : []),
          ]),

          // Certifications
          new Paragraph({
            children: [
              new TextRun({
                text: "CERTIFICATIONS",
                bold: true,
                size: 24,
                color: "059669",
              }),
            ],
            heading: HeadingLevel.HEADING_2,
          }),

          ...resumeData.certifications.map(
            (cert) =>
              new Paragraph({
                children: [
                  new TextRun({
                    text: `• ${cert.name}`,
                    bold: true,
                    size: 20,
                  }),
                  new TextRun({
                    text: ` - ${cert.issuer} (${cert.year})`,
                    size: 20,
                  }),
                ],
                spacing: { after: 50 },
              })
          ),

          // Footer
          new Paragraph({
            children: [
              new TextRun({
                text: "References available upon request",
                italics: true,
                size: 18,
                color: "6b7280",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 400 },
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `David_Quaye_${variant}_Resume.docx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Generate high-quality PDF from HTML element
export async function generateProfessionalPDF(
  elementId: string,
  filename: string
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with ID '${elementId}' not found`);
  }

  try {
    // Create canvas from HTML element
    const canvas = await html2canvas(element, {
      useCORS: true,
      allowTaint: false,
      background: "#ffffff",
      width: element.scrollWidth,
      height: element.scrollHeight,
    });

    // Create PDF
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "letter",
    });

    // Calculate dimensions to fit A4 with proper centering
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const margin = 0; // No margin for full width
    const contentWidth = pdfWidth - margin * 2;
    const contentHeight = pdfHeight - margin * 2;

    const imgWidth = canvas.width;
    const imgHeight = canvas.height;

    // Calculate scale to fit content properly
    const scaleX = contentWidth / (imgWidth * 0.264583); // Convert pixels to mm
    const scaleY = contentHeight / (imgHeight * 0.264583);
    const scale = Math.min(scaleX, scaleY, 1);

    const scaledWidth = imgWidth * 0.264583 * scale;
    const scaledHeight = imgHeight * 0.264583 * scale;

    // Center the content on the page
    const imgX = (pdfWidth - scaledWidth) / 2;
    const imgY = margin;

    pdf.addImage(imgData, "PNG", imgX, imgY, scaledWidth, scaledHeight);

    // Handle multiple pages if content is too long
    const totalPDFPages = Math.ceil(scaledHeight / contentHeight);
    for (let i = 1; i < totalPDFPages; i++) {
      pdf.addPage();
      pdf.addImage(
        imgData,
        "PNG",
        imgX,
        -(contentHeight * i) + imgY,
        scaledWidth,
        scaledHeight
      );
    }

    pdf.save(filename);
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw new Error("Failed to generate PDF. Please try again.");
  }
}

// Create a temporary styled resume element for PDF generation
export function createStyledResumeElement(resumeData: ResumeData): HTMLElement {
  const container = document.createElement("div");
  container.id = "pdf-resume-container";
  container.style.cssText = `
    font-family: 'Arial', sans-serif;
    background: white;
    color: #1f2937;
    width: 216mm;
    min-height: 279mm;
    margin: 0 auto;
    padding: 0;
    box-sizing: border-box;
    line-height: 1.4;
    font-size: 11pt;
    position: absolute;
    left: -9999px;
    top: 0;
    display: block;
  `;

  container.innerHTML = `
    <div style="padding: 10mm;">
    <div style="text-align: center; margin-bottom: 20pt; border-bottom: 2px solid #059669; padding-bottom: 15pt;">
      <h1 style="margin: 0; font-size: 24pt; font-weight: bold; color: #1f2937;">${
        resumeData.contact.name
      }</h1>
      <p style="margin: 5pt 0; font-size: 14pt; color: #059669; font-weight: 500;">${
        resumeData.contact.title
      }</p>
      <div style="display: flex; justify-content: center; gap: 20pt; margin-top: 10pt; font-size: 10pt;">
        <span>📍 ${resumeData.contact.location}</span>
        <span>📱 ${resumeData.contact.phone}</span>
        <span>📧 ${resumeData.contact.email}</span>
        <span>🔗 ${resumeData.contact.github}</span>
      </div>
    </div>

    <div style="margin-bottom: 15pt;">
      <h2 style="font-size: 14pt; font-weight: bold; color: #059669; border-bottom: 1px solid #059669; padding-bottom: 3pt; margin-bottom: 8pt;">PROFESSIONAL SUMMARY</h2>
      <p style="text-align: justify; margin: 0; line-height: 1.5;">${
        resumeData.summary
      }</p>
    </div>

    <div style="margin-bottom: 15pt;">
      <h2 style="font-size: 14pt; font-weight: bold; color: #059669; border-bottom: 1px solid #059669; padding-bottom: 3pt; margin-bottom: 8pt;">CORE COMPETENCIES</h2>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10pt;">
        <div>
          <p style="margin: 3pt 0;"><strong>Frontend:</strong> ${resumeData.skills.frontend.join(
            ", "
          )}</p>
          <p style="margin: 3pt 0;"><strong>Backend:</strong> ${resumeData.skills.backend.join(
            ", "
          )}</p>
        </div>
        <div>
          <p style="margin: 3pt 0;"><strong>Design:</strong> ${resumeData.skills.design.join(
            ", "
          )}</p>
          <p style="margin: 3pt 0;"><strong>Tools:</strong> ${resumeData.skills.tools.join(
            ", "
          )}</p>
        </div>
      </div>
      <p style="margin: 3pt 0;"><strong>Cloud & CMS:</strong> ${resumeData.skills.cloud.join(
        ", "
      )}</p>
    </div>

    <div style="margin-bottom: 15pt;">
      <h2 style="font-size: 14pt; font-weight: bold; color: #059669; border-bottom: 1px solid #059669; padding-bottom: 3pt; margin-bottom: 8pt;">PROFESSIONAL EXPERIENCE</h2>
      ${resumeData.experience
        .map(
          (exp) => `
        <div style="margin-bottom: 12pt; border-left: 3px solid #059669; padding-left: 10pt;">
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 3pt;">
            <h3 style="margin: 0; font-size: 12pt; font-weight: bold;">${
              exp.title
            }</h3>
            <span style="font-size: 10pt; color: #059669; font-weight: 500;">${
              exp.duration
            }</span>
          </div>
          <p style="margin: 0 0 5pt 0; font-size: 11pt; color: #059669; font-weight: 500;">${
            exp.company
          } • ${exp.location}</p>
          <ul style="margin: 0; padding-left: 15pt;">
            ${exp.achievements
              .map(
                (achievement) =>
                  `<li style="margin: 2pt 0; font-size: 10pt;">${achievement}</li>`
              )
              .join("")}
          </ul>
        </div>
      `
        )
        .join("")}
    </div>

    <div style="margin-bottom: 15pt;">
      <h2 style="font-size: 14pt; font-weight: bold; color: #059669; border-bottom: 1px solid #059669; padding-bottom: 3pt; margin-bottom: 8pt;">EDUCATION</h2>
      ${resumeData.education
        .map(
          (edu) => `
        <div style="margin-bottom: 8pt; border-left: 3px solid #059669; padding-left: 10pt;">
          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <h3 style="margin: 0; font-size: 12pt; font-weight: bold;">${
              edu.degree
            }</h3>
            <span style="font-size: 10pt; color: #059669; font-weight: 500;">${
              edu.duration
            }</span>
          </div>
          <p style="margin: 2pt 0; font-size: 11pt; color: #059669;">${
            edu.institution
          }</p>
          ${
            edu.grade || edu.status
              ? `<p style="margin: 0; font-size: 10pt; color: #6b7280;">${
                  edu.grade || edu.status
                }</p>`
              : ""
          }
        </div>
      `
        )
        .join("")}
    </div>

    <div style="margin-bottom: 15pt;">
      <h2 style="font-size: 14pt; font-weight: bold; color: #059669; border-bottom: 1px solid #059669; padding-bottom: 3pt; margin-bottom: 8pt;">CERTIFICATIONS</h2>
      ${resumeData.certifications
        .map(
          (cert) => `
        <p style="margin: 3pt 0; font-size: 10pt;">• <strong>${cert.name}</strong> - ${cert.issuer} (${cert.year})</p>
      `
        )
        .join("")}
    </div>

    <div style="text-align: center; margin-top: 20pt; padding-top: 10pt; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; font-size: 9pt; color: #6b7280; font-style: italic;">References available upon request</p>
    </div>
    </div>
  `;

  document.body.appendChild(container);
  return container;
}
