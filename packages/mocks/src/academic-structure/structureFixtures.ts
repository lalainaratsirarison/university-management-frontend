import { initialAcademicYear } from "../academic-years/mockAcademicYears";
import { cohortId, type AcademicStructure, type Cohort, type Program } from "./structureModels";

const faculties = [
  { id: "sciences", label: "Sciences", archived: false },
  { id: "economics", label: "Économie", archived: false },
  { id: "law", label: "Droit", archived: false },
];

const profiles = [
  { id: "sciences", label: "Licence informatique", department: "Informatique", tutor: "Maxime Ravel" },
  { id: "economics", label: "Licence gestion", department: "Gestion", tutor: "Nina Fontaine" },
  { id: "law", label: "Licence droit", department: "Sciences juridiques", tutor: "Sonia Petit" },
];

export const initialPrograms: readonly Program[] = profiles.map(({ id, label, tutor }) => ({
  id, departmentId: "dep-" + id, label, tutor, archived: false,
  levels: [1, 2, 3].map((number) => ({ number, label: "Licence " + number, archived: false })),
}));

function seedCohort(year: string, programId: string, level: number, code: string, schedule: string): Cohort {
  return { id: cohortId(year, programId, level, code), code, label: "Classe " + code, year, programId, level, schedule,
    capacity: 120, status: "active",
    waves: [
      { id: "main", label: "Vague 1 – Septembre" },
      { id: "late", label: "Vague 2 – Octobre" },
    ].map(({ id, label }) => ({ id, label, archived: false, capacity: 60, groups:
      [16, 8, 20].map((baseline, index) => ({
        id: "TD-0" + (index + 1), label: "TD-0" + (index + 1), capacity: 20,
        baseline: year === initialAcademicYear && programId === "sciences" && level === 1 && code === "A" && id === "main" && index === 0
          ? baseline - 2 : baseline,
        archived: false,
      })),
    })),
  };
}

export const initialStructure: AcademicStructure = {
  faculties,
  departments: profiles.map(({ id, department }) => ({ id: "dep-" + id, label: department, facultyId: id, archived: false })),
  programs: [...initialPrograms],
  cohorts: [initialAcademicYear, "2027–2028"].flatMap((year) => initialPrograms.flatMap((program) => program.levels.flatMap(({ number }) =>
    [seedCohort(year, program.id, number, "A", "Matin"), seedCohort(year, program.id, number, "B", "Après-midi")]))),
};
