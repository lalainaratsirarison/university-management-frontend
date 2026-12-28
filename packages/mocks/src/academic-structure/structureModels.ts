export interface NamedUnit { id: string; label: string; archived: boolean }
export interface Department extends NamedUnit { facultyId: string }
export interface Level { number: number; label: string; archived: boolean }
export interface Program extends NamedUnit { departmentId: string; tutor: string; levels: Level[] }
export interface Group extends NamedUnit { capacity: number; baseline: number }
export interface Wave extends NamedUnit { capacity: number; groups: Group[] }
export const cohortStatuses = { planned: "Planifiée", active: "Active", closed: "Fermée", archived: "Archivée" } as const;
export type CohortStatus = keyof typeof cohortStatuses;
export interface Cohort {
  id: string;
  label: string;
  status: CohortStatus;
  code: string;
  year: string;
  programId: string;
  level: number;
  schedule: string;
  capacity: number;
  waves: Wave[];
}
export interface AcademicStructure { faculties: NamedUnit[]; departments: Department[]; programs: Program[]; cohorts: Cohort[] }

export function canConfigureCohort(cohort: Cohort) {
  return cohort.status === "active" || cohort.status === "planned";
}

export function cohortId(year: string, programId: string, level: number, code: string) {
  return [year, programId, level, code].join(".");
}
