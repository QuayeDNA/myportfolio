import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from "docx";
// import { saveAs } from "file-saver";
import { ResumeData } from "../constants/resumeData";

export const generateResumeDocx = async (data: ResumeData): Promise<void> => {
  try {
    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              margin: {
                top: 720, // 0.5 inch
                right: 720,
                bottom: 720,
                left: 720,
              },
            },
          },
          children: [
            // Header with name and title
            new Paragraph({
              children: [
                new TextRun({
                  text: data.contact.name,
                  bold: true,
                  size: 32,
                  color: "1F2937",
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: data.contact.title,
                  size: 24,
                  color: "4B5563",
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 240 },
            }),

            // Contact Information
            new Paragraph({
              children: [
                new TextRun({
                  text: `${data.contact.location} | ${data.contact.phone} | ${data.contact.email} | ${data.contact.github}`,
                  size: 20,
                  color: "6B7280",
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 360 },
            }),

            // Professional Summary
            new Paragraph({
              children: [
                new TextRun({
                  text: "PROFESSIONAL SUMMARY",
                  bold: true,
                  size: 24,
                  color: "1F2937",
                }),
              ],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 120, after: 120 },
              border: {
                bottom: {
                  color: "1F2937",
                  space: 1,
                  style: BorderStyle.SINGLE,
                  size: 6,
                },
              },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: data.summary,
                  size: 20,
                  color: "374151",
                }),
              ],
              spacing: { after: 240 },
              alignment: AlignmentType.JUSTIFIED,
            }),

            // Skills Section
            new Paragraph({
              children: [
                new TextRun({
                  text: "SKILLS",
                  bold: true,
                  size: 24,
                  color: "1F2937",
                }),
              ],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 120, after: 120 },
              border: {
                bottom: {
                  color: "1F2937",
                  space: 1,
                  style: BorderStyle.SINGLE,
                  size: 6,
                },
              },
            }),

            // Skills content
            ...data.skills.flatMap((skillCategory) => [
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${skillCategory.title}: `,
                    bold: true,
                    size: 20,
                    color: "059669",
                  }),
                  new TextRun({
                    text: skillCategory.skills.join(", "),
                    size: 20,
                    color: "374151",
                  }),
                ],
                spacing: { after: 120 },
              }),
            ]),

            // Experience Section
            new Paragraph({
              children: [
                new TextRun({
                  text: "EXPERIENCE",
                  bold: true,
                  size: 24,
                  color: "1F2937",
                }),
              ],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 240, after: 120 },
              border: {
                bottom: {
                  color: "1F2937",
                  space: 1,
                  style: BorderStyle.SINGLE,
                  size: 6,
                },
              },
            }),

            // Experience content
            ...data.experience.flatMap((exp) => [
              new Paragraph({
                children: [
                  new TextRun({
                    text: exp.title,
                    bold: true,
                    size: 22,
                    color: "1F2937",
                  }),
                  new TextRun({
                    text: ` | ${exp.duration}`,
                    size: 20,
                    color: "059669",
                  }),
                ],
                spacing: { after: 60 },
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${exp.company} • ${exp.location}`,
                    size: 20,
                    color: "059669",
                    italics: true,
                  }),
                ],
                spacing: { after: 120 },
              }),
              ...exp.responsibilities.map(
                (resp) =>
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `• ${resp}`,
                        size: 20,
                        color: "374151",
                      }),
                    ],
                    spacing: { after: 80 },
                    indent: { left: 360 },
                  })
              ),
              new Paragraph({
                text: "",
                spacing: { after: 120 },
              }),
            ]),

            // Education Section
            new Paragraph({
              children: [
                new TextRun({
                  text: "EDUCATION",
                  bold: true,
                  size: 24,
                  color: "1F2937",
                }),
              ],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 120, after: 120 },
              border: {
                bottom: {
                  color: "1F2937",
                  space: 1,
                  style: BorderStyle.SINGLE,
                  size: 6,
                },
              },
            }),

            // Education content
            ...data.education.flatMap((edu) => [
              new Paragraph({
                children: [
                  new TextRun({
                    text: edu.degree,
                    bold: true,
                    size: 22,
                    color: "1F2937",
                  }),
                  new TextRun({
                    text: ` | ${edu.duration}`,
                    size: 20,
                    color: "059669",
                  }),
                ],
                spacing: { after: 60 },
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: edu.institution,
                    size: 20,
                    color: "059669",
                    italics: true,
                  }),
                ],
                spacing: { after: edu.grade || edu.status ? 60 : 120 },
              }),
              ...(edu.grade || edu.status
                ? [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: edu.grade || edu.status || "",
                          size: 18,
                          color: "6B7280",
                        }),
                      ],
                      spacing: { after: 120 },
                    }),
                  ]
                : []),
            ]),

            // Certifications Section
            new Paragraph({
              children: [
                new TextRun({
                  text: "CERTIFICATIONS",
                  bold: true,
                  size: 24,
                  color: "1F2937",
                }),
              ],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 120, after: 120 },
              border: {
                bottom: {
                  color: "1F2937",
                  space: 1,
                  style: BorderStyle.SINGLE,
                  size: 6,
                },
              },
            }),

            // Certifications content
            ...data.certifications.flatMap((cert) => [
              new Paragraph({
                children: [
                  new TextRun({
                    text: cert.name,
                    bold: true,
                    size: 22,
                    color: "1F2937",
                  }),
                  new TextRun({
                    text: ` | ${cert.year}`,
                    size: 20,
                    color: "059669",
                  }),
                ],
                spacing: { after: 60 },
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: cert.issuer,
                    size: 20,
                    color: "059669",
                    italics: true,
                  }),
                ],
                spacing: { after: cert.description ? 60 : 120 },
              }),
              ...(cert.description
                ? [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: cert.description,
                          size: 18,
                          color: "6B7280",
                        }),
                      ],
                      spacing: { after: 120 },
                    }),
                  ]
                : []),
            ]),

            // Additional Information
            new Paragraph({
              children: [
                new TextRun({
                  text: "ADDITIONAL INFORMATION",
                  bold: true,
                  size: 24,
                  color: "1F2937",
                }),
              ],
              heading: HeadingLevel.HEADING_2,
              spacing: { before: 120, after: 120 },
              border: {
                bottom: {
                  color: "1F2937",
                  space: 1,
                  style: BorderStyle.SINGLE,
                  size: 6,
                },
              },
            }),

            ...(data.additional.languages.length > 0
              ? [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: "Languages: ",
                        bold: true,
                        size: 20,
                        color: "059669",
                      }),
                      new TextRun({
                        text: data.additional.languages.join(", "),
                        size: 20,
                        color: "374151",
                      }),
                    ],
                    spacing: { after: 120 },
                  }),
                ]
              : []),

            ...(data.additional.interests.length > 0
              ? [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: "Interests: ",
                        bold: true,
                        size: 20,
                        color: "059669",
                      }),
                      new TextRun({
                        text: data.additional.interests.join(", "),
                        size: 20,
                        color: "374151",
                      }),
                    ],
                    spacing: { after: 120 },
                  }),
                ]
              : []),

            ...(data.additional.tools.length > 0
              ? [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: "Tools: ",
                        bold: true,
                        size: 20,
                        color: "059669",
                      }),
                      new TextRun({
                        text: data.additional.tools.join(", "),
                        size: 20,
                        color: "374151",
                      }),
                    ],
                    spacing: { after: 120 },
                  }),
                ]
              : []),

            // References note
            new Paragraph({
              children: [
                new TextRun({
                  text: "References available upon request",
                  size: 18,
                  color: "6B7280",
                  italics: true,
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { before: 240 },
            }),
          ],
        },
      ],
    });

    // Generate and save the document
    const buffer = await Packer.toBlob(doc);
    const fileName = `${data.contact.name.replace(/\s+/g, "_")}_Resume.docx`;

    // Create download link
    const url = window.URL.createObjectURL(buffer);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error generating DOCX:", error);
    throw new Error("Failed to generate DOCX file");
  }
};

export const handlePrintResume = (): void => {
  // Add print-specific class to body for enhanced styling
  document.body.classList.add("printing-resume");

  // Trigger print dialog
  window.print();

  // Remove print class after printing
  setTimeout(() => {
    document.body.classList.remove("printing-resume");
  }, 1000);
};
