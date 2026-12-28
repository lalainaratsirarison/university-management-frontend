export const generatedKinds = {
  enrollment: "Attestation de scolarité", bulletin: "Bulletin semestriel", transcript: "Relevé de notes", jury: "Procès-verbal de jury",
  invoice: "Facture", receipt: "Reçu de paiement", notice: "Convocation d’examen", attendance: "Relevé de présence",
} as const;

export type GeneratedKind = keyof typeof generatedKinds;
export const templateFields = ["{{titulaire}}", "{{reference}}", "{{date}}"] as const;

export interface TemplateFields {
  kind: GeneratedKind; code: string; name: string; heading: string; introduction: string; closing: string;
}
export interface DocumentTemplate extends TemplateFields {
  id: string; version: number; revision: number; actorId: string; createdAt: string;
  status: "draft" | "active" | "archived";
}
export interface RenderLine { kind: "section" | "row" | "paragraph"; value: string }
export interface RenderDocument { heading: string; introduction: string; closing: string; lines: RenderLine[] }

export interface GeneratedFrom {
  kind: GeneratedKind; sourceId: string; sourceRevision: string; label: string; to: string;
  templateId: string; templateVersion: number; templateName: string; templateCode: string;
}
