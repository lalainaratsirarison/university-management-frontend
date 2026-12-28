import type { Attachment } from "./attendanceModels";

const accepted = new Set(["application/pdf", "image/png", "image/jpeg"]);

export function readProofFile(file: File): Promise<Attachment> {
  if (!accepted.has(file.type) || file.size > 512 * 1024 || !file.size) {
    throw new Error("Choisissez un PDF, PNG ou JPEG de 512 Ko maximum.");
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Impossible de lire la pièce."));
    reader.onload = () => resolve({ name: file.name, mime: file.type, content: String(reader.result) });
    reader.readAsDataURL(file);
  });
}
