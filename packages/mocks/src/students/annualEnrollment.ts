import { assignmentOccupancy } from "../academic-structure/assignmentCapacity";
import { cohortId, type AcademicStructure } from "../academic-structure/structureModels";
import type { Student } from "./models";
export { enrollmentYears } from "../academic-years/mockAcademicYears";

export interface EnrollmentAssignment { classId: string; waveId: string; groupId: string; classLabel?: string; waveLabel?: string }
export interface EnrollmentDraft extends EnrollmentAssignment { studentId: string; year: string; faculty: string; level: number }

export function enrollmentBlock(student: Student, year: string) {
  if (student.status === "suspended") return "Le dossier est suspendu.";
  const existing = student.enrollments.find((enrollment) => enrollment.year === year);
  if (existing && existing.status !== "pending") return "Une inscription existe déjà pour cette année.";
  return null;
}

export function selectedAssignment(structure: AcademicStructure, draft: EnrollmentDraft) {
  const cohort = structure.cohorts.find((entry) => entry.status === "active"
    && entry.id === cohortId(draft.year, draft.faculty, draft.level, draft.classId));
  const wave = cohort?.waves.find(({ id, archived }) => id === draft.waveId && !archived);
  const group = wave?.groups.find(({ id, archived }) => id === draft.groupId && !archived);
  return { cohort, wave, group };
}

export function availableSeats(students: readonly Student[], structure: AcademicStructure, draft: EnrollmentDraft) {
  const { cohort, wave, group } = selectedAssignment(structure, draft);
  if (!cohort || !wave || !group) return 0;
  return Math.max(0, Math.min(
    cohort.capacity - assignmentOccupancy(students, cohort),
    wave.capacity - assignmentOccupancy(students, cohort, wave),
    group.capacity - assignmentOccupancy(students, cohort, wave, group),
  ));
}
