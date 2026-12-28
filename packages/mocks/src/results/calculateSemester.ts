import { cohortRoster, targetRoster } from "../academic-structure/assignmentCapacity";
import { mockAcademicStructure } from "../academic-structure/mockAcademicStructure";
import { isReleased, type Evaluation } from "../evaluations/evaluationModels";
import { mockEvaluations } from "../evaluations/mockEvaluations";
import { mockStudents } from "../students/mockStudents";
import type { CurriculumRow } from "../teaching/curriculumModels";
import { mockCurricula } from "../teaching/mockCurricula";
import { mockOffers } from "../teaching/mockOffers";
import type { SemesterResult, SemesterRule, SemesterScope, SubjectResult, UnitResult } from "./resultModels";

function semesterData() {
  const structure = mockAcademicStructure.list();
  const students = mockStudents.list();
  const { curricula } = mockCurricula.list();
  const offers = mockOffers.list().filter(({ status }) => status !== "cancelled");
  const entries = structure.cohorts.flatMap((cohort) => {
    const roster = cohortRoster(students, cohort);
    if (!roster.length) return [];
    const programs = curricula.filter((entry) => entry.programId === cohort.programId && entry.yearId === cohort.year
      && (entry.status === "published" || entry.status === "archived"));
    const active = programs.filter(({ status }) => status === "published").sort((a, b) => b.version - a.version)[0];
    return programs.flatMap((curriculum) => {
      const members = roster.flatMap((student) => {
        const enrollment = student.enrollments.find((entry) => entry.year === cohort.year);
        const reference = enrollment?.curriculum ?? active;
        return reference?.id === curriculum.id && reference.version === curriculum.version && enrollment ? [{ student, enrollment }] : [];
      });
      if (!members.length) return [];
      const rows = curriculum.rows.filter(({ level }) => level === cohort.level);
      const periods = new Set(rows.map(({ periodId }) => periodId));
      return [...periods].map((periodId) => {
        const items = rows.filter((row) => row.periodId === periodId);
        const scope: SemesterScope = {
          id: [cohort.id, curriculum.id, curriculum.version, periodId].join("~"),
          year: cohort.year, program: curriculum.programLabel, level: items[0].levelLabel, cohort: cohort.label,
          curriculumId: curriculum.id, version: curriculum.version, period: items[0].periodLabel,
        };
        const teaching = offers.filter((offer) => offer.curriculum.id === curriculum.id && offer.curriculum.version === curriculum.version
          && offer.periodId === periodId && offer.targets.some(({ cohortId }) => cohortId === cohort.id));
        return { scope, items, teaching, members };
      });
    });
  });
  return { structure, students, entries };
}

export function semesterScopes() {
  return semesterData().entries.map(({ scope }) => scope);
}

function average(values: { score: number; weight: number }[]) {
  const weight = values.reduce((sum, value) => sum + value.weight, 0);
  return weight ? values.reduce((sum, value) => sum + value.score * value.weight, 0) / weight : null;
}

function subjectResult(row: CurriculumRow, evaluations: Evaluation[], studentId: string, rule: SemesterRule): SubjectResult {
  const marks: { score: number; weight: number }[] = [];
  const problems = new Set<string>();
  for (const evaluation of evaluations) {
    const grade = evaluation.rows.find((entry) => entry.studentId === studentId);
    if (!isReleased(evaluation) || !grade || grade.status === "pending") problems.add("Évaluation à publier");
    else if (grade.status === "scored" && grade.normalizedScore !== null) marks.push({ score: grade.normalizedScore, weight: evaluation.coefficient });
    else if (grade.status === "absent" && rule.unjustifiedAsZero) marks.push({ score: 0, weight: evaluation.coefficient });
    else if (grade.status !== "exempt") problems.add("Absence à traiter");
  }
  if (!evaluations.length) problems.add("Aucune évaluation");
  if (!marks.length && !problems.size) problems.add("Dispense sans note");
  return {
    id: row.id, title: row.subjectLabel, unit: row.unitLabel, unitId: row.unitId, credits: row.credits,
    coefficient: row.coefficient, minimum: row.minimumGrade, mandatory: row.mandatory, attempted: row.mandatory || evaluations.length > 0,
    average: problems.size ? null : average(marks), problem: [...problems].join(" · "),
    source: evaluations.map(({ id, revision }) => ({ id, revision })),
  };
}

function unitResult(rows: SubjectResult[], rule: SemesterRule): UnitResult {
  const scored = rows.filter((row) => row.average !== null);
  const complete = rows.every((row) => !row.attempted || row.average !== null);
  const score = complete ? average(scored.map((row) => ({ score: row.average!, weight: row.coefficient }))) : null;
  const passed = scored.filter((row) => row.average! >= row.minimum);
  const compensated = rule.compensation && score !== null && score >= 10 && passed.length < scored.length;
  return {
    id: rows[0].unitId, title: rows[0].unit, average: score,
    credits: rows.reduce((sum, row) => sum + (row.attempted ? row.credits : 0), 0),
    acquired: (compensated ? scored : passed).reduce((sum, row) => sum + row.credits, 0), compensated,
  };
}

export function calculateSemester(scopeId: string, rule: SemesterRule) {
  const { structure, students, entries } = semesterData();
  const entry = entries.find(({ scope }) => scope.id === scopeId);
  if (!entry) throw new Error("Cette promotion ne dispose plus d’un programme ou d’inscriptions pour ce semestre.");
  const evaluations = mockEvaluations.list().filter(({ status }) => status !== "cancelled");
  const audiences = new Map(evaluations.map((evaluation) => [evaluation.id,
    new Set([...evaluation.rows, ...targetRoster(structure, students, evaluation.targets)].map(({ studentId }) => studentId))]));
  const rows = entry.members.map(({ student, enrollment }): SemesterResult => {
    const subjects = entry.items.map((row) => {
      const offers = entry.teaching.filter(({ rowId }) => rowId === row.id);
      return subjectResult(row, evaluations.filter((evaluation) =>
        offers.some(({ id }) => id === evaluation.offerId) && audiences.get(evaluation.id)?.has(student.id)), student.id, rule);
    });
    const units = [...new Set(subjects.map(({ unitId }) => unitId))].map((id) => unitResult(subjects.filter(({ unitId }) => unitId === id), rule));
    const scored = subjects.filter((subject) => subject.average !== null);
    const ready = scored.length > 0 && subjects.every((subject) => !subject.attempted || subject.average !== null);
    const credits = units.reduce((sum, unit) => sum + unit.credits, 0);
    const acquired = units.reduce((sum, unit) => sum + unit.acquired, 0);
    const suggested = ready ? (Math.abs(acquired - credits) < 1e-8 ? "passed" : "retake") : null;
    return {
      studentId: student.id, name: student.name, group: enrollment.group ?? "", wave: enrollment.assignment?.waveLabel ?? "",
      average: ready ? average(scored.map((row) => ({ score: row.average!, weight: row.coefficient }))) : null,
      credits, acquired, ready, suggested, decision: suggested, comment: "", subjects, units,
    };
  });
  return { scope: entry.scope, rows: rows.sort((a, b) => a.name.localeCompare(b.name, "fr")) };
}
