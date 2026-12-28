import type { GradeInput } from "../evaluations/evaluationModels";

export const incidentTypes = {
  late: "Retard", absence: "Absence", fraud: "Fraude présumée", material: "Matériel interdit", conduct: "Comportement",
  technical: "Problème technique", room: "Problème de salle", document: "Erreur dans le sujet", other: "Autre",
} as const;
export const severities = { info: "Information", low: "Faible", medium: "Moyenne", high: "Grave", critical: "Critique" } as const;
export const incidentDecisions = {
  none: "Aucune suite", warning: "Avertissement", exclusion: "Exclusion", annulment: "Annulation", other: "Autre décision",
} as const;
export const copyStatuses = { pending: "À réceptionner", received: "Remise", missing: "Non remise", lost: "Perdue", cancelled: "Annulée" } as const;

export interface IncidentInput {
  studentId: string; roomId: string; type: keyof typeof incidentTypes; severity: keyof typeof severities; description: string;
}

export interface ExamIncident extends IncidentInput {
  id: string; at: string; actorId: string;
  resolution?: { decision: keyof typeof incidentDecisions; detail: string; at: string; actorId: string };
}

export interface ExamCopy {
  code: string;
  studentId: string;
  status: keyof typeof copyStatuses;
  receipt?: { at: string; actorId: string; detail: string };
  grade?: Omit<GradeInput, "studentId"> & { at: string; actorId: string };
}

export interface ExamCollection {
  anonymous: boolean;
  evaluationId: string;
  maxScore: number;
  corrector: { id: string; name: string };
  copies: ExamCopy[];
  reviewed?: { at: string; actorId: string };
  transmitted?: { at: string; actorId: string };
}
