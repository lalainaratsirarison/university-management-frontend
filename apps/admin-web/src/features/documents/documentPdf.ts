import type { RenderDocument } from "./templateModels";

const replacements: Record<string, number> = {
  "€": 128, "‚": 130, "ƒ": 131, "„": 132, "…": 133, "†": 134, "‡": 135, "‰": 137, "Š": 138, "‹": 139, "Œ": 140,
  "Ž": 142, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "™": 153, "š": 154, "›": 155,
  "œ": 156, "ž": 158, "Ÿ": 159,
};

function hex(value: string) {
  return Array.from(value.normalize("NFC"), (character) => {
    const point = character.codePointAt(0)!;
    const code = replacements[character] ?? (point >= 32 && point <= 255 ? point : undefined);
    if (code === undefined) throw new Error("Le modèle PDF de démonstration ne peut pas afficher le caractère « " + character + " ».");
    return code.toString(16).padStart(2, "0");
  }).join("");
}

function width(value: string, size: number) {
  return Array.from(value).reduce((sum, letter) => sum + size * (/[MW@%]/.test(letter) ? 1 : /[li.' ,:|]/.test(letter) ? 0.34 :
    /[A-ZÀ-Þ]/.test(letter) ? 0.75 : 0.62), 0);
}

function wrap(value: string, size: number) {
  return value.split(/\r?\n/).flatMap((paragraph) => {
    const lines: string[] = [];
    let line = "";
    for (const word of paragraph.trim().split(/\s+/)) {
      const chunk = line ? line + " " + word : word;
      if (width(chunk, size) <= 480) { line = chunk; continue; }
      if (line) { lines.push(line); line = ""; }
      for (const letter of word) {
        if (width(line + letter, size) > 480) { lines.push(line); line = ""; }
        line += letter;
      }
    }
    if (line) lines.push(line);
    return lines;
  });
}

function draw(text: string, x: number, y: number, size: number, bold = false, white = false) {
  return "BT /" + (bold ? "F2" : "F1") + " " + size + " Tf " + (white ? "1 1 1" : "0.12 0.15 0.21") + " rg "
    + x + " " + y + " Td <" + hex(text) + "> Tj ET\n";
}

export function renderDocumentPdf(input: RenderDocument): Uint8Array {
  const content: string[] = [];
  let page = "";
  let y = 0;
  function startPage() {
    page = "0.12 0.15 0.21 rg 0 746 595 96 re f\n0.96 0.74 0.27 rg 48 766 45 3 re f\n"
      + draw("INEDIT Université", 48, 795, 22, true, true)
      + draw("DOCUMENT DE DÉMONSTRATION", 48, 779, 9, false, true);
    y = 714;
  }
  function endPage() {
    page += "0.85 0.87 0.91 RG 48 56 m 547 56 l S\n" + draw("INEDIT Université  |  Démonstration", 48, 38, 9)
      + draw("Page " + (content.length + 1), 496, 38, 9);
    content.push(page);
  }
  function paragraph(value: string, size: number, bold: boolean, gap: number) {
    const lines = wrap(value, size);
    if (!lines.length) return;
    const leading = size + 5;
    if (bold && lines.length * leading + 15 <= 640 && y - lines.length * leading - 15 < 74) { endPage(); startPage(); }
    for (const line of lines) {
      if (y < 74) { endPage(); startPage(); }
      page += draw(line, 48, y, size, bold);
      y -= leading;
    }
    y -= gap;
  }
  startPage();
  paragraph(input.heading, 24, true, 10);
  paragraph(input.introduction, 11, false, 12);
  for (const line of input.lines) {
    if (line.kind === "section") {
      y -= 8;
      paragraph(line.value, 13, true, 3);
    } else paragraph(line.value, 10, false, line.kind === "row" ? 0 : 6);
  }
  paragraph(input.closing, 11, false, 0);
  endPage();

  const pageIds = content.map((_, index) => 5 + index * 2);
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [" + pageIds.map((id) => id + " 0 R").join(" ") + "] /Count " + content.length + " >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  ];
  content.forEach((body, index) => {
    objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "
      + (pageIds[index] + 1) + " 0 R >>", "<< /Length " + body.length + " >>\nstream\n" + body + "endstream");
  });
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((object, index) => {
    const offset = pdf.length;
    pdf += (index + 1) + " 0 obj\n" + object + "\nendobj\n";
    return offset;
  });
  const xref = pdf.length;
  pdf += "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n"
    + offsets.map((offset) => String(offset).padStart(10, "0") + " 00000 n \n").join("")
    + "trailer\n<< /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
  return new TextEncoder().encode(pdf);
}
