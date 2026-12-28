import type { DocumentType } from "./documentModels";
import { generatedKinds, type DocumentTemplate, type GeneratedKind } from "./templateModels";

export const generatedTypeId = (kind: GeneratedKind) => kind === "enrollment" ? "ATTESTATION" : "GEN-" + kind;

const defaultCopy: Record<GeneratedKind, string> = {
  enrollment: "INEDIT Université atteste que {{titulaire}} figure au registre des inscriptions.",
  bulletin: "Résultats semestriels publiés de {{titulaire}}.",
  transcript: "Relevé consolidé des résultats publiés de {{titulaire}}.",
  jury: "Décisions publiées du jury pour {{titulaire}}.",
  invoice: "Facture émise sous la référence {{reference}}.",
  receipt: "Justificatif du paiement associé au reçu {{reference}}.",
  notice: "Convocation publiée pour {{titulaire}}.",
  attendance: "Présences validées pour {{titulaire}}.",
};

export function initialTemplates(): DocumentTemplate[] {
  return (Object.entries(generatedKinds) as [GeneratedKind, string][]).map(([kind, name]) => ({
    id: "MODELE-" + kind, code: "MODELE-" + kind.toUpperCase(), kind, name, heading: name, introduction: defaultCopy[kind],
    closing: "Établi le {{date}} pour la démonstration UniPortail.", status: "active", version: 1, revision: 1,
    actorId: "Système", createdAt: "2026-09-07T00:00:00Z",
  }));
}

export function generatedTypes(): DocumentType[] {
  return (Object.entries(generatedKinds) as [GeneratedKind, string][]).filter(([kind]) => kind !== "enrollment")
    .map(([kind, name]) => ({
      id: generatedTypeId(kind), name, code: "GEN-" + kind.toUpperCase(),
      category: kind === "invoice" || kind === "receipt" ? "financial" : kind === "notice" ? "exam" : "academic",
      confidential: kind !== "notice", formats: ["application/pdf"], maxKiB: 4096, requiresExpiry: false, official: true,
      requiresValidation: true, active: true, revision: 1, generationOnly: true,
    }));
}
