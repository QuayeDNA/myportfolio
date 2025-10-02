import { Document, Packer, Paragraph, TextRun } from "docx";

export async function exportResumeToDocx(resumeHtml: string, filename: string) {
  // Simple HTML to plain text conversion (for demo; real use would need a full parser)
  const plainText = resumeHtml.replace(/<[^>]+>/g, "");
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            children: [new TextRun(plainText)],
          }),
        ],
      },
    ],
  });
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
