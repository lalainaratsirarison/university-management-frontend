import type { CurriculumReference } from "./curriculumModels";

export const offerStatuses = {
  planned: "Planifié", open: "Ouvert", running: "En cours", completed: "Terminé", cancelled: "Annulé", archived: "Archivé",
} as const;
export type OfferStatus = keyof typeof offerStatuses;
export const offerTransitions = {
  planned: ["open", "cancelled"], open: ["running", "cancelled"], running: ["completed", "cancelled"],
  completed: ["archived"], cancelled: ["archived"], archived: [],
} satisfies Record<OfferStatus, OfferStatus[]>;
export const offerActions = {
  planned: "Planifier", open: "Ouvrir l’enseignement", running: "Démarrer l’enseignement",
  completed: "Terminer l’enseignement", cancelled: "Annuler l’enseignement", archived: "Archiver l’enseignement",
} as const;
export const activityTypes = { lecture: "CM", tutorial: "TD", practical: "TP", project: "Projet" } as const;
export const offerTeacherRoles = { lead: "Responsable", teacher: "Enseignant", coTeacher: "Co-enseignant", contributor: "Intervenant" } as const;

export interface OfferScope { cohortId: string; waveId: string; groupId: string }
export interface OfferTarget extends OfferScope { label: string }
export interface OfferActivity { id: string; type: keyof typeof activityTypes; label: string; hours: number }
export interface OfferTeacher { teacherId: string; name: string; role: keyof typeof offerTeacherRoles; hours: number }
export interface OfferInput {
  programId: string;
  yearId: string;
  rowId: string;
  targets: OfferScope[];
  description: string;
}
export interface TeachingOffer extends Omit<OfferInput, "targets"> {
  id: string;
  status: OfferStatus;
  targets: OfferTarget[];
  curriculum: CurriculumReference;
  programLabel: string;
  level: number;
  levelLabel: string;
  periodLabel: string;
  periodId: string;
  start: string;
  end: string;
  subjectId: string;
  subjectLabel: string;
  unitId: string;
  unitLabel: string;
  hours: number;
  activities: OfferActivity[];
  team: OfferTeacher[];
  history: { status: OfferStatus; at: string }[];
}

export function totalHours(entries: readonly { hours: number }[]) {
  return entries.reduce((sum, { hours }) => sum + Math.round(hours * 100), 0) / 100;
}

export function scopeKey(target: OfferScope) {
  return [target.cohortId, target.waveId, target.groupId].join("|");
}
