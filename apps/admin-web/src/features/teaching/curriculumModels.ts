export interface TeachingUnit {
  id: string;
  label: string;
  programId: string;
  archived: boolean;
  subjectIds: string[];
}

export const curriculumStatuses = {
  draft: "Brouillon", review: "En révision", approved: "Validé", published: "Publié", archived: "Archivé",
} as const;
export type CurriculumStatus = keyof typeof curriculumStatuses;
export type CurriculumReference = Pick<Curriculum, "id" | "version">;

export interface CurriculumRowInput {
  level: number;
  periodId: string;
  unitId: string;
  subjectId: string;
  credits: number;
  coefficient: number;
  hours: number;
  minimumGrade: number;
  mandatory: boolean;
}

export interface CurriculumRow extends CurriculumRowInput {
  id: string;
  levelLabel: string;
  periodLabel: string;
  unitLabel: string;
  subjectLabel: string;
}

export interface Curriculum {
  id: string;
  programId: string;
  programLabel: string;
  yearId: string;
  label: string;
  description: string;
  version: number;
  status: CurriculumStatus;
  basedOn?: string;
  rows: CurriculumRow[];
}

export const nextCurriculumStatus = {
  draft: "review", review: "approved", approved: "published", published: "archived", archived: null,
} as const;

export const curriculumActions = {
  draft: "Soumettre à révision", review: "Valider le programme", approved: "Publier le programme", published: "Archiver le programme",
} as const;

export function curriculumTotals(rows: readonly CurriculumRow[]) {
  const totals = rows.reduce((totals, row) => ({ credits: totals.credits + row.credits, hours: totals.hours + row.hours }), { credits: 0, hours: 0 });
  return { credits: Math.round(totals.credits * 100) / 100, hours: Math.round(totals.hours * 100) / 100 };
}
