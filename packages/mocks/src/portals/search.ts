import { publishedOccurrences, occurrenceRoster } from "../attendance/mockAttendance";
import { academicDate } from "../academic-years/mockAcademicYears";
import type { DocumentAccess } from "../documents/documentModels";
import { mockDocuments } from "../documents/mockDocuments";
import { readFinance } from "../finance/financeStorage";
import { normalizeSearch } from "../roles/models";
import { mockStudents } from "../students/mockStudents";
import { mockTeachers } from "../teachers/mockTeachers";
import { teacherName } from "../teachers/teacherModels";
import { teacherEvaluations } from "./teacherPortal";

export interface SearchResult { id: string; group: string; label: string; detail?: string; to: string }
export interface AdminSearchRights { students: boolean; teachers: boolean; finance: boolean; documents: DocumentAccess }

const groupSize = 5;

/** Chaque mot doit être présent, dans n’importe quel ordre. */
function matcher(query: string) {
  const words = normalizeSearch(query).split(/\s+/);
  return (...fields: (string | undefined)[]) => {
    const text = normalizeSearch(fields.join(" "));
    return words.every((word) => text.includes(word));
  };
}
const tooShort = (query: string) => normalizeSearch(query).length < 2;

export function searchAdmin(query: string, rights: AdminSearchRights): SearchResult[] {
  if (tooShort(query)) return [];
  const matches = matcher(query);
  const results: SearchResult[] = [];
  if (rights.students) results.push(...mockStudents.list().filter(({ name, id, email }) => matches(name, id, email)).slice(0, groupSize)
    .map((student) => ({ id: student.id, group: "Étudiants", label: student.name,
      detail: [student.id, student.enrollments[0]?.program].filter(Boolean).join(" · "), to: "/etudiants/" + encodeURIComponent(student.id) })));
  if (rights.teachers) results.push(...mockTeachers.list().teachers.filter((teacher) => matches(teacherName(teacher), teacher.id, teacher.email))
    .slice(0, groupSize).map((teacher) => ({ id: teacher.id, group: "Enseignants", label: teacherName(teacher), detail: teacher.specialty,
      to: "/enseignants/" + encodeURIComponent(teacher.id) })));
  if (rights.finance) {
    const { invoices, payments } = readFinance();
    results.push(...[
      ...invoices.map((entry) => ({ id: entry.id, label: entry.number ?? "Facture en brouillon", detail: "Facture · " + entry.studentName,
        to: "/finance/factures/" + encodeURIComponent(entry.id) })),
      ...payments.map((entry) => ({ id: entry.id, label: entry.number, detail: "Paiement · " + entry.studentName,
        to: "/finance/paiements/" + encodeURIComponent(entry.id) })),
    ].filter(({ label, detail }) => matches(label, detail)).slice(0, groupSize).map((entry) => ({ ...entry, group: "Factures et paiements" })));
  }
  if (rights.documents.read) results.push(...mockDocuments.list(rights.documents)
    .filter(({ title, reference, links }) => matches(title, reference, ...links.map(({ label }) => label))).slice(0, groupSize)
    .map((entry) => ({ id: entry.id, group: "Documents", label: entry.title, detail: entry.reference, to: "/documents/" + encodeURIComponent(entry.id) })));
  return results;
}

export function searchTeacher(query: string, teacherId: string): SearchResult[] {
  if (tooShort(query)) return [];
  const matches = matcher(query);
  const sessions = publishedOccurrences().filter(({ occurrence }) => occurrence.teacherId === teacherId)
    .sort((a, b) => b.occurrence.date.localeCompare(a.occurrence.date));
  // Le portail n’a pas de fiche étudiant : le résultat ouvre l’appel de la séance la plus récente.
  const students = new Map<string, SearchResult>();
  for (const session of sessions) for (const { studentId, name } of occurrenceRoster(session)) {
    if (!students.has(studentId) && matches(name, studentId)) students.set(studentId, { id: studentId, group: "Étudiants", label: name,
      detail: "Appel du " + academicDate(session.occurrence.date) + " · " + session.occurrence.subject,
      to: "/presences/seances/" + encodeURIComponent(session.occurrence.id) });
  }
  return [
    ...[...students.values()].slice(0, groupSize),
    ...teacherEvaluations(teacherId).filter(({ title, subject }) => matches(title, subject)).slice(0, groupSize)
      .map((entry) => ({ id: entry.id, group: "Évaluations", label: entry.title, detail: entry.subject, to: "/evaluations/" + encodeURIComponent(entry.id) + "/notes" })),
    ...sessions.filter(({ occurrence }) => matches(occurrence.subject, occurrence.activity, ...occurrence.targets.map(({ label }) => label))).slice(0, groupSize)
      .map(({ occurrence }) => ({ id: occurrence.id, group: "Séances", label: occurrence.subject,
        detail: academicDate(occurrence.date) + " · " + occurrence.start, to: "/presences/seances/" + encodeURIComponent(occurrence.id) })),
  ];
}
