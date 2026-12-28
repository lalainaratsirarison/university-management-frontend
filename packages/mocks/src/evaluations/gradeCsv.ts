import { parseCsv } from "../import/csv";
import { normalizeSearch } from "../roles/models";
import { validateGrade, type Evaluation, type GradeInput, type ResultStatus } from "./evaluationModels";

const statuses: Record<string, ResultStatus> = {
  notee: "scored", present: "scored", absent: "absent", absence_non_justifiee: "absent",
  absence_justifiee: "justified", absent_justifie: "justified", dispense: "exempt", dispensee: "exempt",
};
const token = (value: string) => normalizeSearch(value).replace(/[\s’-]+/g, "_");

export interface GradeImportRow { line: number; matricule: string; input?: GradeInput; problem?: string }

export function gradeCsv(raw: string, evaluation: Evaluation): GradeImportRow[] {
  const file = parseCsv(raw);
  const keys = file.headers.map(token);
  const idColumn = keys.indexOf("matricule");
  const scoreColumn = keys.indexOf("note");
  const statusColumn = keys.indexOf("statut");
  const commentColumn = keys.indexOf("commentaire");
  if (idColumn < 0 || scoreColumn < 0) throw new Error("Les colonnes matricule et note sont obligatoires.");
  if (new Set(keys).size !== keys.length) throw new Error("Un nom de colonne est utilisé plusieurs fois.");
  const roster = new Map(evaluation.rows.map(({ studentId }) => [studentId.toUpperCase(), studentId]));
  const matricules = file.rows.map(({ cells }) => (cells[idColumn] ?? "").trim().toUpperCase());
  const counts = new Map<string, number>();
  for (const id of matricules) counts.set(id, (counts.get(id) ?? 0) + 1);
  return file.rows.map(({ line, cells }, index) => {
    const matricule = matricules[index];
    const entry = { line, matricule };
    if (cells.length !== file.headers.length) return { ...entry, problem: "Le nombre de colonnes ne correspond pas à l’en-tête." };
    if (!matricule) return { ...entry, problem: "Matricule manquant." };
    if ((counts.get(matricule) ?? 0) > 1) return { ...entry, problem: "Matricule en double dans le fichier." };
    const studentId = roster.get(matricule);
    if (!studentId) return { ...entry, problem: "Matricule absent de la feuille d’évaluation." };
    const value = cells[scoreColumn].trim().replace(",", ".");
    const key = token(cells[statusColumn] ?? "");
    const status = key ? statuses[key] : "scored";
    if (!status) return { ...entry, problem: "Statut inconnu." };
    if (value && !/^\d+(?:\.\d{1,2})?$/.test(value)) return { ...entry, problem: "Note invalide." };
    const input: GradeInput = { studentId, status, rawScore: value ? Number(value) : null, comment: (cells[commentColumn] ?? "").trim() };
    const problem = validateGrade(input, evaluation.maxScore);
    return problem ? { ...entry, problem } : { ...entry, input };
  });
}
