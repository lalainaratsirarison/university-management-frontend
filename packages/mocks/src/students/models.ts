import type { BadgeProps } from "@university/ui";
import type { EnrollmentAssignment } from "./annualEnrollment";
import type { CurriculumReference } from "../teaching/curriculumModels";

export { initialAcademicYear as currentAcademicYear, previousAcademicYear } from "../academic-years/mockAcademicYears";

export type StudentStatus = "enrolled" | "admitted" | "suspended";
export type EnrollmentStatus = "active" | "pending" | "completed" | "suspended";
type StatusStyle = { label: string; tone: BadgeProps["variant"] };

export const studentStatuses: Record<StudentStatus, StatusStyle> = {
  enrolled: { label: "Inscrit", tone: "success" },
  admitted: { label: "Admis", tone: "default" },
  suspended: { label: "Suspendu", tone: "danger" },
};
export const enrollmentStatuses: Record<EnrollmentStatus, StatusStyle> = {
  active: { label: "Active", tone: "success" },
  pending: { label: "En attente", tone: "warning" },
  completed: { label: "Terminée", tone: "default" },
  suspended: { label: "Suspendue", tone: "danger" },
};

export interface Enrollment {
  year: string;
  // Existing demo records store the program identifier under this property.
  faculty: string;
  program: string;
  level: number;
  levelLabel?: string;
  curriculum?: CurriculumReference;
  group: string | null;
  status: EnrollmentStatus;
  date: string;
  assignment?: EnrollmentAssignment;
  validatedAt?: string;
  result?: { average: number; credits: number; date: string };
}

export interface StudentGrade {
  code: string;
  course: string;
  credits: number;
  weight: number;
  grade: number;
}

export interface StudentDocument {
  id: string;
  title: string;
  date: string;
  description: string;
  status: "verified" | "review";
}

export interface Attendance {
  classes: number;
  justified: number;
  unjustified: number;
}

export interface Student {
  id: string;
  accountId?: string;
  name: string;
  email: string;
  phone: string | null;
  birthDate: string;
  city: string;
  status: StudentStatus;
  scholarship: boolean;
  enrollments: readonly Enrollment[];
  grades: readonly StudentGrade[];
  attendance: Attendance | null;
  documents: readonly StudentDocument[];
  credits: number;
}

export const studentDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" });
export const studentNumber = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

export function enrolledLevel(entry: Enrollment) {
  return entry.levelLabel ?? "Licence " + entry.level;
}

export function attendanceRate(attendance: Attendance) {
  const { classes, justified, unjustified } = attendance;
  return classes ? Math.round((classes - justified - unjustified) / classes * 100) : null;
}

export function gradeAverage(grades: readonly StudentGrade[]) {
  if (!grades.length) return null;
  const weight = grades.reduce((total, entry) => total + entry.weight, 0);
  return grades.reduce((total, entry) => total + entry.grade * entry.weight, 0) / weight;
}
