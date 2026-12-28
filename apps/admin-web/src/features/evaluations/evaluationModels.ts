import type { OfferTarget } from "../teaching/offerModels";

export const evaluationStatuses = {
  draft: "Brouillon", entry: "En saisie", review: "À vérifier", validated: "Validée",
  published: "Publiée", locked: "Verrouillée", cancelled: "Annulée",
} as const;
export const resultStatuses = {
  pending: "Non renseignée", scored: "Notée", absent: "Absence non justifiée",
  justified: "Absence justifiée", exempt: "Dispensé",
} as const;
export type EvaluationStatus = keyof typeof evaluationStatuses;
export type ResultStatus = keyof typeof resultStatuses;
export const evaluationTransitions = {
  draft: ["entry", "cancelled"], entry: ["review", "cancelled"], review: ["entry", "validated"],
  validated: ["entry", "published"], published: ["locked"], locked: [], cancelled: [],
} satisfies Record<EvaluationStatus, EvaluationStatus[]>;

export interface EvaluationInput {
  title: string; description: string; offerId: string; activityId: string; targetKey: string; type: string;
  date: string; maxScore: number; passingScore: number; coefficient: number;
}
export interface GradeInput { studentId: string; status: ResultStatus; rawScore: number | null; comment: string }
export interface GradeRow extends GradeInput { name: string; normalizedScore: number | null }
export interface EvaluationEvent {
  id: string; actorId: string; at: string; action: string; detail: string;
  studentId?: string; before?: GradeInput; after?: GradeInput;
}
export interface Evaluation extends EvaluationInput {
  id: string; revision: number; status: EvaluationStatus; yearId: string; period: string;
  subjectId: string; subject: string; typeLabel: string; program: string; level: string;
  targets: OfferTarget[]; teachers: string[];
  rows: GradeRow[]; history: EvaluationEvent[];
  examTransfers?: Record<string, { studentIds: string[]; at: string }>;
}

export const scoreFormat = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
export const isReleased = (evaluation: Evaluation) => evaluation.status === "published" || evaluation.status === "locked";

export function scoreLabel(grade: GradeInput, maxScore: number) {
  return grade.status === "scored" && grade.rawScore !== null ? scoreFormat.format(grade.rawScore) + " / " + maxScore : resultStatuses[grade.status];
}

export function validateGrade(mark: GradeInput, maxScore: number): string | undefined {
  if (!Object.hasOwn(resultStatuses, mark.status)) return "Statut de résultat inconnu.";
  if (mark.comment.length > 240) return "Le commentaire doit contenir au plus 240 caractères.";
  if (mark.status !== "scored") return mark.rawScore === null ? undefined : "Retirez la note pour ce statut.";
  if (mark.rawScore === null || !Number.isFinite(mark.rawScore)) return "Saisissez une note valide.";
  if (mark.rawScore < 0 || mark.rawScore > maxScore) return "La note doit être comprise entre 0 et " + maxScore + ".";
  if (Math.abs(mark.rawScore * 100 - Math.round(mark.rawScore * 100)) > 1e-8) return "Utilisez deux décimales au maximum.";
  return undefined;
}
