import { initialAcademicYear, previousAcademicYear } from "../academic-years/mockAcademicYears";
import { cohortId } from "../academic-structure/structureModels";
import { type Teacher, type TeacherAssignment } from "./teacherModels";

export const initialTeachers: Teacher[] = [
  { id: "ENS-0001", firstName: "Marc", lastName: "Laurent", title: "Maître de conférences",
    email: "marc.laurent@example.test", phone: "+261 00 00 000 40", departmentId: "dep-sciences", specialty: "Génie logiciel",
    type: "permanent", status: "active", accountId: "ADM-008", availability: [{ id: "marc-lundi", weekday: 0, start: "08:00", end: "12:00" }] },
  { id: "ENS-0002", firstName: "Sophie", lastName: "Bernard", title: "Chargée de cours",
    email: "sophie.bernard@example.test", phone: "", departmentId: "dep-law", specialty: "Droit public",
    type: "temporary", status: "active", accountId: "ADM-004", availability: [{ id: "sophie-jeudi", weekday: 3, start: "13:00", end: "17:00" }] },
  { id: "ENS-0003", firstName: "Miora", lastName: "Andrianina", title: "Professeure invitée",
    email: "miora.andrianina@example.test", phone: "", departmentId: "dep-economics", specialty: "Économie appliquée",
    type: "visiting", status: "inactive", accountId: "", availability: [] },
];

const currentAssignment: TeacherAssignment = {
  id: "AFT-0001", teacherId: "ENS-0001", cohortId: cohortId(initialAcademicYear, "sciences", 1, "A"),
  waveId: "main", subjectId: "INF101", role: "lead", yearId: initialAcademicYear, programId: "sciences",
  subjectLabel: "Algorithmique et programmation", cohortLabel: "Classe A", waveLabel: "Vague 1 – Septembre",
  programLabel: "Licence informatique", levelLabel: "Licence 1",
  start: "2026-09-07", end: "2027-01-29", hours: 36, closedAt: null,
};

export const initialAssignments: TeacherAssignment[] = [
  currentAssignment,
  { ...currentAssignment, id: "AFT-0002", cohortId: cohortId(previousAcademicYear, "sciences", 1, "A"),
    yearId: previousAcademicYear, start: "2025-09-08", end: "2026-01-30", hours: 30, closedAt: "2026-01-30" },
  { ...currentAssignment, id: "AFT-0003", teacherId: "ENS-0002", cohortId: cohortId(initialAcademicYear, "law", 3, "B"),
    subjectId: "DRO301", subjectLabel: "Droit administratif", programId: "law", programLabel: "Licence droit", levelLabel: "Licence 3",
    cohortLabel: "Classe B", waveId: "", waveLabel: "", hours: 42 },
];
