import type { BadgeProps } from "@university/ui";
import type { CurriculumReference } from "../teaching/curriculumModels";

export const teacherTypes = { permanent: "Permanent", temporary: "Vacataire", visiting: "Invité" } as const;
export const teacherStatuses = {
  active: { label: "Actif", tone: "success" },
  inactive: { label: "Inactif", tone: "default" },
  suspended: { label: "Suspendu", tone: "warning" },
  ended: { label: "Contrat terminé", tone: "default" },
  archived: { label: "Archivé", tone: "default" },
} satisfies Record<string, { label: string; tone: BadgeProps["variant"] }>;
export const teachingRoles = { lead: "Responsable", contributor: "Intervenant" } as const;
export const weekdays = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

export interface TeacherInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  title: string;
  specialty: string;
  type: keyof typeof teacherTypes;
  status: keyof typeof teacherStatuses;
  accountId: string;
}

export interface Availability { id: string; weekday: number; start: string; end: string }
export interface Teacher extends TeacherInput {
  id: string;
  availability: Availability[];
}

export interface TeacherAssignmentInput {
  cohortId: string;
  waveId: string;
  subjectId: string;
  role: keyof typeof teachingRoles;
  start: string;
  end: string;
  hours: number;
}

export interface TeacherAssignment extends TeacherAssignmentInput {
  id: string;
  teacherId: string;
  yearId: string;
  programId: string;
  subjectLabel: string;
  cohortLabel: string;
  waveLabel: string;
  programLabel: string;
  levelLabel: string;
  curriculum?: CurriculumReference;
  closedAt: string | null;
}

export interface TeacherHistory {
  id: string;
  teacherId: string;
  actorId: string;
  at: string;
  action: string;
  detail: string;
}

export const teacherName = ({ firstName, lastName }: Teacher) => firstName + " " + lastName;
export const formatHours = (hours: number) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(hours) + " h";
