import type { OfferTarget } from "../teaching/offerModels";
import type { ExamCollection, ExamIncident } from "./examExecutionModels";

export const sessionStatuses = { draft: "Brouillon", planned: "Planifiée", open: "Ouverte", running: "En cours", ended: "Terminée", validated: "Validée", archived: "Archivée", cancelled: "Annulée" } as const;
export const sessionTransitions = {
  draft: ["planned", "cancelled"], planned: ["open", "cancelled"], open: ["running", "cancelled"], running: ["ended"],
  ended: ["validated"], validated: ["archived"], archived: [], cancelled: [],
} satisfies Record<keyof typeof sessionStatuses, (keyof typeof sessionStatuses)[]>;
export const paperStatuses = { draft: "Brouillon", ready: "Prête", published: "Publiée", cancelled: "Annulée" } as const;
export const noticePolicies = { optional: "Facultatives", disabled: "Désactivées", required: "Obligatoires avant publication" } as const;
export const noticeStatuses = { generated: "Générée", published: "Publiée", cancelled: "Annulée" } as const;

export type ExamSessionStatus = keyof typeof sessionStatuses;
export type PaperStatus = keyof typeof paperStatuses;
export type NoticePolicy = keyof typeof noticePolicies;
export type NoticeStatus = keyof typeof noticeStatuses;

export interface SessionInput {
  code: string; label: string; yearId: string; type: string; start: string; end: string; description: string;
  noticePolicy: NoticePolicy;
}
export interface ExamPeriod { id: string; label: string; start: string; end: string }
export interface ExamSession extends SessionInput {
  id: string; typeLabel: string; status: ExamSessionStatus; revision: number; periods: ExamPeriod[];
}
export interface Exam {
  id: string; sessionId: string; periodId: string; code: string; label: string; description: string;
}
export interface PaperInput {
  label: string; offerId: string; targetKey: string; evaluationId: string; date: string; start: string; end: string; instructions: string;
}
export interface ExamCandidate {
  studentId: string; name: string; roomId: string; seat: number | null; reason?: string; excluded?: boolean;
}
export interface ExamRoom {
  roomId: string; label: string; location: string; seats: number;
  proctors: { id: string; name: string }[];
}
export interface ExamNotice {
  id: string; version: number; studentId: string; name: string; room: string; location: string; seat: number;
  yearId: string; program: string; level: string; exam: string; subject: string; paper: string;
  date: string; start: string; end: string; instructions: string;
  status: NoticeStatus; generatedAt: string; publishedAt?: string;
}
export interface ExamPaper extends PaperInput {
  id: string; examId: string; revision: number; status: PaperStatus; version: number;
  yearId: string; subject: string; program: string; level: string; targets: OfferTarget[];
  rosterValidated: boolean; candidates: ExamCandidate[]; rooms: ExamRoom[]; notices: ExamNotice[];
  incidents?: ExamIncident[];
  collection?: ExamCollection;
  history: { id: string; action: string; actorId: string; at: string }[];
}
export interface ExamData { sessions: ExamSession[]; exams: Exam[]; papers: ExamPaper[] }

export function activeCandidates(paper: ExamPaper) {
  return paper.candidates.filter(({ excluded }) => !excluded);
}
