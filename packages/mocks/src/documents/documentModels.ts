import type { DocumentTemplate, GeneratedFrom } from "./templateModels";

export const documentCategories = {
  identity: "Identité", academic: "Académique", financial: "Financier", administrative: "Administratif", admission: "Candidature", exam: "Examen",
} as const;
export const documentStatuses = { pending: "À vérifier", generated: "Généré", validated: "Validé", published: "Publié",
  rejected: "Rejeté", expired: "Expiré", archived: "Archivé" } as const;
export const documentFormats = { "application/pdf": "PDF", "image/png": "PNG", "image/jpeg": "JPEG" } as const;
export const entityTypes = { student: "Étudiant", enrollment: "Inscription", teacher: "Enseignant", invoice: "Facture",
  payment: "Paiement", exam: "Épreuve", institution: "Établissement" } as const;
export const linkRoles = { owner: "Dossier principal", proof: "Justificatif", source: "Pièce associée" } as const;

export type DocumentFormat = keyof typeof documentFormats;
export type EntityType = keyof typeof entityTypes;
export type DocumentStatus = keyof typeof documentStatuses;

export interface DocumentTypeFields {
  code: string; name: string; category: keyof typeof documentCategories;
  formats: DocumentFormat[]; maxKiB: number; requiresValidation: boolean; requiresExpiry: boolean; confidential: boolean; official: boolean;
}
export interface DocumentType extends DocumentTypeFields { id: string; revision: number; active: boolean; generationOnly?: boolean }
export interface RelatedEntity { type: EntityType; id: string; label: string; to?: string; studentId?: string }
export interface DocumentLink extends RelatedEntity { role: keyof typeof linkRoles }
export interface StoredFile { name: string; mime: DocumentFormat; size: number; checksum: string }
export interface DocumentVersion extends StoredFile {
  id: string; number: number; status: "pending" | "generated" | "validated" | "published" | "rejected"; expiry: string; uploadedAt: string; uploadedBy: string;
  decision?: { at: string; actorId: string; reason: string };
}
export interface DocumentRecord {
  id: string; revision: number; reference: string; title: string; description: string; typeId: string; typeName: string;
  category: DocumentType["category"]; confidential: boolean; official: boolean; links: DocumentLink[];
  versions: DocumentVersion[]; archived?: { at: string; actorId: string; reason: string };
  generatedFrom?: GeneratedFrom;
  history: { at: string; actorId: string; label: string; detail: string }[];
}
export interface DocumentData { documents: DocumentRecord[]; types: DocumentType[]; templates: DocumentTemplate[]; nextNumber: number }
export type DocumentAccess = { read: boolean; confidential: boolean };

const campusDay = new Intl.DateTimeFormat("sv-SE", { timeZone: "Indian/Antananarivo", year: "numeric", month: "2-digit", day: "2-digit" });
export const documentDay = (date = new Date()) => campusDay.format(date);

export function documentStatus(record: DocumentRecord, day = documentDay()): DocumentStatus {
  if (record.archived) return "archived";
  const version = record.versions[0];
  if ((version.status === "validated" || version.status === "published") && version.expiry && version.expiry < day) return "expired";
  return version.status;
}

/** Décision attendue sur la dernière version, déposée ou générée. */
export const awaitsReview = ({ archived, versions: [{ status }] }: DocumentRecord) => !archived && (status === "pending" || status === "generated");

export function mayReadDocument(record: DocumentRecord, access: DocumentAccess) {
  return access.read && (!record.confidential || access.confidential);
}
