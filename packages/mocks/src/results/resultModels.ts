export const juryStatuses = { draft: "À délibérer", validated: "Validé", published: "Publié" } as const;
export const reportStatuses = { draft: "Généré", validated: "Validé", published: "Publié" } as const;
export const decisions = { passed: "Semestre validé", retake: "Rattrapage", failed: "Semestre non validé" } as const;
export type Decision = keyof typeof decisions;

export interface SemesterRule {
  compensation: boolean;
  unjustifiedAsZero: boolean;
}

export interface SemesterScope {
  id: string;
  year: string;
  program: string;
  level: string;
  cohort: string;
  curriculumId: string;
  version: number;
  period: string;
}

export interface SubjectResult {
  id: string;
  title: string;
  unitId: string;
  unit: string;
  coefficient: number;
  credits: number;
  minimum: number;
  mandatory: boolean;
  attempted: boolean;
  average: number | null;
  problem: string;
  source: { id: string; revision: number }[];
}

export interface UnitResult {
  id: string;
  title: string;
  average: number | null;
  credits: number;
  acquired: number;
  compensated: boolean;
}

export interface SemesterResult {
  studentId: string;
  name: string;
  group: string;
  wave: string;
  average: number | null;
  credits: number;
  acquired: number;
  units: UnitResult[];
  subjects: SubjectResult[];
  ready: boolean;
  suggested: Decision | null;
  decision: Decision | null;
  comment: string;
}

export interface Jury {
  id: string;
  scope: SemesterScope;
  status: keyof typeof juryStatuses;
  revision: number;
  version: number;
  rule: SemesterRule;
  calculatedAt: string;
  validatedAt?: string;
  validatedBy?: string;
  publishedAt?: string;
  reason: string;
  members: string;
  rows: SemesterResult[];
}

export interface ReportCard {
  id: string;
  juryId: string;
  version: number;
  scope: SemesterScope;
  rule: SemesterRule;
  status: keyof typeof reportStatuses;
  result: SemesterResult;
  generatedAt: string;
  generatedBy: string;
  validatedAt?: string;
  validatedBy?: string;
  publishedAt?: string;
  publishedBy?: string;
  reason: string;
}

export const defaultRule: SemesterRule = { compensation: false, unjustifiedAsZero: false };
