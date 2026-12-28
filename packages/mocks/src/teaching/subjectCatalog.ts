import { mockAcademicStructure } from "../academic-structure/mockAcademicStructure";
import { mockAudit } from "../audit/mockAudit";

export const subjectTypes = { course: "Cours", tutorial: "Travaux dirigés", practical: "Travaux pratiques", project: "Projet",
  internship: "Stage", seminar: "Séminaire", workshop: "Atelier", other: "Autre" } as const;
export interface Subject {
  id: string;
  label: string;
  programId: string;
  archived: boolean;
  type: keyof typeof subjectTypes;
  description: string;
}
const storageKey = "inedit.admin.demo.subjects.v1";

const initialSubjects = [
  { id: "INF101", programId: "sciences", label: "Algorithmique et programmation" },
  { id: "INF302", programId: "sciences", label: "Systèmes et réseaux" },
  { id: "INF303", programId: "sciences", label: "Bases de données" },
  { id: "GES101", programId: "economics", label: "Principes de gestion" },
  { id: "GES301", programId: "economics", label: "Analyse financière" },
  { id: "DRO101", programId: "law", label: "Introduction au droit" },
  { id: "DRO301", programId: "law", label: "Droit administratif" },
];

function list(): Subject[] {
  const stored = localStorage.getItem(storageKey);
  const entries: Array<Pick<Subject, "id" | "label" | "programId" | "archived"> & Partial<Subject>> = stored
    ? JSON.parse(stored) : initialSubjects.map((entry) => ({ ...entry, archived: false }));
  return entries.map((entry) => ({ type: "course", description: "", ...entry }));
}

export const mockSubjects = {
  list,
  reset() { localStorage.removeItem(storageKey); },
  save(input: Subject, actorId: string, existingId?: string) {
    const subjects = list();
    const entry = { ...input, id: existingId ?? input.id.trim().toUpperCase(), label: input.label.trim(), description: input.description.trim() };
    if (!/^[A-Z0-9][A-Z0-9-]{0,19}$/.test(entry.id) || !entry.label || entry.label.length > 120) {
      throw new Error("Renseignez un code de 1 à 20 lettres, chiffres ou tirets et un intitulé de 120 caractères au maximum.");
    }
    if (!Object.hasOwn(subjectTypes, entry.type) || entry.description.length > 500) throw new Error("Vérifiez le type et la description de la matière.");
    const existing = subjects.find(({ id }) => id === entry.id);
    if (existingId && !existing) throw new Error("Cette matière est introuvable.");
    if (!existingId && existing) throw new Error("Ce code matière est déjà utilisé.");
    if (entry.programId && !mockAcademicStructure.list().programs.some(({ id, archived }) => id === entry.programId
      && (!archived || entry.programId === existing?.programId))) throw new Error("Sélectionnez une formation disponible.");
    const next = existing ? subjects.map((row) => row.id === entry.id ? entry : row) : [...subjects, entry];
    localStorage.setItem(storageKey, JSON.stringify(next));
    mockAudit.record({ actorId, action: "SUBJECT_UPDATED", target: entry.label, detail: entry.id, outcome: "recorded" });
    return next;
  },
};
