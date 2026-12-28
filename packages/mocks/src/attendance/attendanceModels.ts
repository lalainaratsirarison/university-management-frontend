import type { Occurrence } from "../scheduling/scheduleModels";

export const attendanceStatuses = {
  pending: "Non renseigné", present: "Présent", absent: "Absent", late: "En retard",
  partial: "Présence partielle", early: "Départ anticipé",
} as const;
export const sheetStatuses = {
  planned: "Planifiée", open: "Ouverte", inProgress: "En cours", closed: "Clôturée", validated: "Validée", cancelled: "Annulée",
} as const;
export const proofStatuses = { pending: "À traiter", approved: "Accepté", rejected: "Refusé" } as const;
export const proofTypes = { medical: "Motif médical", administrative: "Convocation", personal: "Motif personnel", other: "Autre" } as const;

export type SheetStatus = keyof typeof sheetStatuses;
export type AttendanceStatus = keyof typeof attendanceStatuses;
export type ProofStatus = keyof typeof proofStatuses;
export interface AttendanceActor { id: string; roles: string[] }
export interface AttendanceMark { studentId: string; status: AttendanceStatus; minutes: number }
export interface AttendanceRow extends AttendanceMark { name: string }
export interface AttendanceEvent {
  id: string; at: string; actor: AttendanceActor; action: string; detail: string;
  method: "Manuelle" | "Correction" | "Justificatif";
}
export interface AttendanceSheet {
  occurrence: Occurrence; yearId: string; version: number; status: Exclude<SheetStatus, "planned">;
  examPaperId?: string;
  // Absent des feuilles enregistrées avant cette protection : vaut alors 0.
  revision?: number;
  rows: AttendanceRow[]; events: AttendanceEvent[];
}
export interface Attachment { name: string; content: string; mime: string }
export interface AbsenceProof {
  id: string; occurrenceId: string; studentId: string; type: keyof typeof proofTypes; reason: string;
  attachment?: Attachment; status: ProofStatus; submittedAt: string; decision?: string;
}
export interface AttendanceThresholds { minimumRate: number; maximumAbsences: number }
export interface PublishedOccurrence { occurrence: Occurrence; yearId: string; version: number }

export function durationMinutes(start: string, end: string) {
  const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
  return minutes(end) - minutes(start);
}

export function justified(proofs: readonly AbsenceProof[], occurrenceId: string, row: AttendanceRow) {
  return row.status === "absent" && proofs.some((entry) => entry.occurrenceId === occurrenceId
    && entry.studentId === row.studentId && entry.status === "approved");
}

export function formatMark(row: AttendanceMark) {
  return attendanceStatuses[row.status] + (row.minutes > 0 ? " · " + row.minutes + " min" : "");
}
