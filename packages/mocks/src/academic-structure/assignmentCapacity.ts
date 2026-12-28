import type { Student } from "../students/models";
import type { OfferScope } from "../teaching/offerModels";
import type { AcademicStructure, Cohort, Group, Wave } from "./structureModels";

export function cohortRoster(students: readonly Student[], cohort: Cohort, wave?: Wave, group?: Group) {
  return students.filter((student) => student.enrollments.some((entry) =>
    (entry.status === "active" || entry.status === "completed") && entry.year === cohort.year
    && entry.faculty === cohort.programId && entry.level === cohort.level
    && entry.assignment?.classId === cohort.code && (!wave || entry.assignment.waveId === wave.id)
    && (!group || entry.assignment.groupId === group.id)));
}

export function assignmentOccupancy(students: readonly Student[], cohort: Cohort, wave?: Wave, group?: Group) {
  const groups = group ? [group] : (wave ? [wave] : cohort.waves).flatMap((entry) => entry.groups);
  return groups.reduce((total, entry) => total + entry.baseline, 0) + cohortRoster(students, cohort, wave, group).length;
}

export function targetRoster(structure: AcademicStructure, students: readonly Student[], targets: readonly OfferScope[]) {
  const roster = new Map<string, { studentId: string; name: string }>();
  const eligible = students.filter(({ status }) => status !== "suspended");
  for (const target of targets) {
    const cohort = structure.cohorts.find(({ id }) => id === target.cohortId);
    const wave = target.waveId ? cohort?.waves.find(({ id }) => id === target.waveId) : undefined;
    const group = target.groupId ? wave?.groups.find(({ id }) => id === target.groupId) : undefined;
    if (!cohort || (target.waveId && !wave) || (target.groupId && !group)) continue;
    for (const student of cohortRoster(eligible, cohort, wave, group)) roster.set(student.id, { studentId: student.id, name: student.name });
  }
  return [...roster.values()].sort((a, b) => a.name.localeCompare(b.name, "fr"));
}
