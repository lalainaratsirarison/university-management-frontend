import { enrollmentYears } from "../academic-years/mockAcademicYears";
import { mockAudit } from "../audit/mockAudit";
import { canConfigureCohort, cohortId, cohortStatuses, type AcademicStructure, type Cohort, type CohortStatus, type Group, type Level, type NamedUnit, type Wave } from "./structureModels";
import { initialStructure } from "./structureFixtures";

const storageKey = "inedit.admin.demo.academic-structure.v1";

function list(): AcademicStructure {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) as AcademicStructure : structuredClone(initialStructure);
}

export function programsForEnrollment(structure: AcademicStructure) {
  return structure.programs.filter((program) => {
    const department = structure.departments.find(({ id }) => id === program.departmentId);
    return !program.archived && department && !department.archived
      && structure.faculties.some(({ id, archived }) => id === department.facultyId && !archived)
      && program.levels.some(({ archived }) => !archived);
  });
}

export function facultyForProgram(structure: AcademicStructure, programId: string) {
  const program = structure.programs.find(({ id }) => id === programId);
  const department = structure.departments.find(({ id }) => id === program?.departmentId);
  return structure.faculties.find(({ id }) => id === department?.facultyId);
}

function requireUnit<T extends Pick<NamedUnit, "id">>(units: readonly T[], id: string): T {
  const entry = units.find((unit) => unit.id === id);
  if (!entry) throw new Error("Cet élément n’existe plus dans la structure académique.");
  return entry;
}

function cleanLabel(value: string) {
  const label = value.trim();
  if (!label || label.length > 120) throw new Error("Renseignez un intitulé de 120 caractères au maximum.");
  return label;
}

function cleanCode(value: string) {
  const code = value.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,19}$/.test(code)) throw new Error("Saisissez un code de 1 à 20 lettres, chiffres ou tirets.");
  return code;
}

function capacity(value: number, occupied: number) {
  if (!Number.isInteger(value) || value < 1 || value > 9999) throw new Error("Indiquez une capacité entière entre 1 et 9 999.");
  if (value < occupied) throw new Error("La capacité ne peut pas être inférieure à l’effectif existant.");
  return value;
}

function upsert<T extends Pick<NamedUnit, "id">>(units: T[], entry: T, editing: boolean) {
  const index = units.findIndex(({ id }) => id.toLowerCase() === entry.id.toLowerCase());
  if (editing && index >= 0) units[index] = entry;
  else if (!editing && index < 0) units.push(entry);
  else throw new Error(editing ? "Cet élément n’existe plus." : "Ce code est déjà utilisé dans ce périmètre.");
}

function save(structure: AcademicStructure, actorId: string, label: string, detail: string) {
  localStorage.setItem(storageKey, JSON.stringify(structure));
  mockAudit.record({ actorId, target: label, detail, action: "ACADEMIC_STRUCTURE_UPDATED", outcome: "recorded" });
}

export type CatalogKind = "faculties" | "departments" | "programs";
export interface UnitInput { code: string; label: string; parent: string; tutor: string; archived: boolean }
export interface CohortInput { code: string; label: string; year: string; programId: string; level: number; schedule: string; capacity: number; status: CohortStatus }
export interface CapacityInput { code: string; label: string; capacity: number; archived: boolean }

function editableCohort(structure: AcademicStructure, id: string) {
  const cohort = requireUnit(structure.cohorts, id);
  if (!enrollmentYears().includes(cohort.year)) throw new Error("Cette année universitaire est en consultation.");
  return cohort;
}

export const mockAcademicStructure = {
  list,
  reset() { localStorage.removeItem(storageKey); },

  saveUnit(kind: CatalogKind, input: UnitInput, actorId: string, id?: string) {
    const structure = list();
    const entry = { id: id ?? cleanCode(input.code), label: cleanLabel(input.label), archived: input.archived };
    if (kind === "faculties") upsert(structure.faculties, entry, Boolean(id));
    if (kind === "departments") {
      requireUnit(structure.faculties, input.parent);
      upsert(structure.departments, { ...entry, facultyId: input.parent }, Boolean(id));
    }
    if (kind === "programs") {
      requireUnit(structure.departments, input.parent);
      const levels = id ? requireUnit(structure.programs, id).levels : [];
      upsert(structure.programs, { ...entry, departmentId: input.parent, tutor: input.tutor.trim(), levels }, Boolean(id));
    }
    save(structure, actorId, entry.label, "Catalogue académique");
    return structure;
  },

  saveLevel(programId: string, input: Level, actorId: string, editing: boolean) {
    const structure = list();
    const program = requireUnit(structure.programs, programId);
    if (!Number.isInteger(input.number) || input.number < 1 || input.number > 9) throw new Error("Choisissez un ordre de niveau compris entre 1 et 9.");
    const index = program.levels.findIndex(({ number }) => number === input.number);
    if (editing !== (index >= 0)) throw new Error(editing ? "Ce niveau est introuvable." : "Un niveau porte déjà ce numéro.");
    const level = { ...input, label: cleanLabel(input.label) };
    if (editing) program.levels[index] = level;
    else program.levels.push(level);
    program.levels.sort((a, b) => a.number - b.number);
    save(structure, actorId, program.label, level.label);
    return structure;
  },

  saveCohort(input: CohortInput, actorId: string, occupied: number, id?: string) {
    const structure = list();
    const previous = id ? editableCohort(structure, id) : undefined;
    const { year, programId, level } = previous ?? input;
    const code = previous?.code ?? cleanCode(input.code).toUpperCase();
    const eligible = programsForEnrollment(structure).some((program) => program.id === programId
      && program.levels.some(({ number, archived }) => number === level && !archived));
    if (!enrollmentYears().includes(year) || (!previous && !eligible)) {
      throw new Error("Choisissez une année ouverte, une formation et un niveau actifs.");
    }
    if (!Object.hasOwn(cohortStatuses, input.status)) throw new Error("Sélectionnez un statut de classe.");
    const cohort: Cohort = { id: cohortId(year, programId, level, code), code, year, programId, level, label: cleanLabel(input.label),
      schedule: input.schedule.trim(), capacity: capacity(input.capacity, occupied), status: input.status,
      waves: previous?.waves ?? [] };
    upsert(structure.cohorts, cohort, Boolean(id));
    save(structure, actorId, cohort.label, "Classe · " + cohort.year);
    return cohort;
  },

  saveWave(id: string, input: CapacityInput, actorId: string, occupied: number, waveId?: string) {
    const structure = list();
    const cohort = editableCohort(structure, id);
    if (!canConfigureCohort(cohort)) throw new Error("Cette classe est en consultation.");
    const previous = waveId ? requireUnit(cohort.waves, waveId) : undefined;
    const wave: Wave = { id: previous?.id ?? cleanCode(input.code), label: cleanLabel(input.label),
      capacity: capacity(input.capacity, occupied), archived: input.archived, groups: previous?.groups ?? [] };
    upsert(cohort.waves, wave, Boolean(previous));
    save(structure, actorId, cohort.label, "Vague · " + wave.label);
    return structure;
  },

  saveGroup(id: string, waveId: string, input: CapacityInput, actorId: string, occupied: number, groupId?: string) {
    const structure = list();
    const cohort = editableCohort(structure, id);
    const wave = requireUnit(cohort.waves, waveId);
    if (!canConfigureCohort(cohort) || wave.archived) throw new Error("Cette vague est en consultation.");
    const previous = groupId ? requireUnit(wave.groups, groupId) : undefined;
    const group: Group = { id: previous?.id ?? cleanCode(input.code).toUpperCase(), label: cleanLabel(input.label),
      capacity: capacity(input.capacity, occupied), archived: input.archived, baseline: previous?.baseline ?? 0 };
    upsert(wave.groups, group, Boolean(previous));
    save(structure, actorId, cohort.label, "Groupe · " + group.label);
    return structure;
  },
};
