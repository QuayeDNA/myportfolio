import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from "docx";
import { saveAs } from "file-saver";
import { contact, experience, education, skills, certifications } from "../data/portfolioData";

function flattenSkills(): string[] {
  return skills.categories.flatMap((cat) => cat.items);
}

export async function generateResumeDocx() {
  const doc = new Document({
    title: `${contact.name} — Resume`,
    description: `Resume of ${contact.name} — ${contact.title}`,
    styles: {
      default: {
        document: {
          run: { font: "Calibri", size: 22, color: "333333" },
          paragraph: { spacing: { after: 120 } },
        },
      },
    },
    sections: [
      {
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
            children: [
              new TextRun({ text: contact.name, bold: true, size: 32, font: "Calibri" }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
            children: [
              new TextRun({ text: contact.title, size: 20, font: "Calibri", color: "666666" }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({ text: `${contact.location}  |  ${contact.email}  |  ${contact.phone}`, size: 18, font: "Calibri", color: "888888" }),
            ],
          }),

          // Summary
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 },
            children: [
              new TextRun({ text: "Summary", bold: true, size: 26, font: "Calibri" }),
            ],
          }),
          new Paragraph({
            spacing: { after: 200 },
            children: [
              new TextRun({ text: "Full-stack developer, game developer, and UI/UX designer with 4+ years of experience building web applications, mobile apps, and interactive experiences end-to-end.", size: 20, font: "Calibri" }),
            ],
          }),

          // Experience
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 },
            children: [
              new TextRun({ text: "Experience", bold: true, size: 26, font: "Calibri" }),
            ],
          }),
          ...experience.flatMap((exp) => [
            new Paragraph({
              spacing: { after: 0 },
              children: [
                new TextRun({ text: exp.title, bold: true, size: 22, font: "Calibri" }),
                new TextRun({ text: `  —  ${exp.company}`, size: 20, font: "Calibri", color: "555555" }),
              ],
            }),
            new Paragraph({
              spacing: { after: 60 },
              children: [
                new TextRun({ text: `${exp.duration}  |  ${exp.location}  |  ${exp.type}`, size: 18, font: "Calibri", color: "888888" }),
              ],
            }),
            ...exp.achievements.map(
              (a) =>
                new Paragraph({
                  bullet: { level: 0 },
                  spacing: { after: 40 },
                  children: [new TextRun({ text: a, size: 20, font: "Calibri" })],
                })
            ),
          ]),

          // Education
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 },
            children: [
              new TextRun({ text: "Education", bold: true, size: 26, font: "Calibri" }),
            ],
          }),
          ...education.flatMap((edu) => [
            new Paragraph({
              spacing: { after: 0 },
              children: [
                new TextRun({ text: edu.degree, bold: true, size: 22, font: "Calibri" }),
              ],
            }),
            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({ text: `${edu.institution}  |  ${edu.duration}`, size: 20, font: "Calibri", color: "555555" }),
              ],
            }),
          ]),

          // Certifications
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 },
            children: [
              new TextRun({ text: "Certifications", bold: true, size: 26, font: "Calibri" }),
            ],
          }),
          ...certifications.map(
            (cert) =>
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: `${cert.name} — ${cert.issuer} (${cert.year})`, size: 20, font: "Calibri" }),
                ],
              })
          ),

          // Skills
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 },
            children: [
              new TextRun({ text: "Technical Skills", bold: true, size: 26, font: "Calibri" }),
            ],
          }),
          new Paragraph({
            spacing: { after: 0 },
            children: [
              new TextRun({ text: flattenSkills().join("  ·  "), size: 20, font: "Calibri", color: "444444" }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${contact.name.replace(/\s+/g, "_")}_Resume.docx`);
}
