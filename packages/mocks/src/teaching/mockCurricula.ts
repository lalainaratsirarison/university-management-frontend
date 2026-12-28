import { mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import { initialAcademicYear, mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockAudit } from "../audit/mockAudit";
import { mockSubjects } from "./subjectCatalog";
import { curriculumStatuses, nextCurriculumStatus, type Curriculum, type CurriculumRow, type CurriculumRowInput,
  type CurriculumStatus, type TeachingUnit } from "./curriculumModels";

const storageKey = "inedit.admin.demo.curricula.v1";
interface TeachingData { units: TeachingUnit[]; curricula: Curriculum[] }

const units: TeachingUnit[] = [
  { id: "UE-INF-01", label: "Fondamentaux algorithmiques", programId: "sciences", subjectIds: ["INF101", "INF303"], archived: false },
  { id: "UE-INF-02", label: "Systèmes et réseaux", programId: "sciences", subjectIds: ["INF302"], archived: false },
];

const initialCurriculum: Curriculum = {
  id: "sciences-v1", programId: "sciences", programLabel: "Licence informatique", label: "Licence informatique",
  yearId: initialAcademicYear, description: "Programme de démonstration du premier semestre.", version: 1, status: "published",
  rows: [{
    id: "info-v1-inf101", level: 1, levelLabel: "Licence 1", periodId: "S1", periodLabel: "Semestre 1",
    unitId: "UE-INF-01", unitLabel: "Fondamentaux algorithmiques", subjectId: "INF101", subjectLabel: "Algorithmique et programmation",
    credits: 6, coefficient: 2, hours: 36, minimumGrade: 10, mandatory: true,
  }, {
    id: "info-v1-inf303", level: 2, levelLabel: "Licence 2", periodId: "S1", periodLabel: "Semestre 1",
    unitId: "UE-INF-01", unitLabel: "Fondamentaux algorithmiques", subjectId: "INF303", subjectLabel: "Bases de données",
    credits: 4, coefficient: 2, hours: 28, minimumGrade: 10, mandatory: true,
  }, {
    id: "info-v1-inf302", level: 3, levelLabel: "Licence 3", periodId: "S1", periodLabel: "Semestre 1",
    unitId: "UE-INF-02", unitLabel: "Systèmes et réseaux", subjectId: "INF302", subjectLabel: "Systèmes et réseaux",
    credits: 4, coefficient: 2, hours: 32, minimumGrade: 10, mandatory: true,
  }],
};

function list(): TeachingData {
  const stored = localStorage.getItem(storageKey);
  return stored ? JSON.parse(stored) as TeachingData : { units: structuredClone(units), curricula: [structuredClone(initialCurriculum)] };
}

function write(data: TeachingData, actorId: string, target: string, detail: string) {
  localStorage.setItem(storageKey, JSON.stringify(data));
  mockAudit.record({ action: "CURRICULUM_UPDATED", actorId, outcome: "recorded", target, detail });
  return data;
}

export function semesters(yearId: string) {
  const year = mockAcademicYears.list().find(({ id }) => id === yearId);
  return (year?.entries ?? []).filter(({ kind }) => kind === "semester").sort((a, b) => a.start.localeCompare(b.start));
}

export function publishedCurriculum(programId: string, yearId: string) {
  return list().curricula.find((entry) => entry.programId === programId && entry.yearId === yearId && entry.status === "published");
}

function programAndYear(programId: string, yearId: string) {
  const program = programsForEnrollment(mockAcademicStructure.list()).find(({ id }) => id === programId);
  const year = mockAcademicYears.list().find(({ id, status }) => id === yearId && (status === "active" || status === "planned"));
  if (!program || !year) throw new Error("Choisissez une formation avec des niveaux actifs et une année ouverte.");
  return { program, year };
}

function findCurriculum(data: TeachingData, id: string) {
  const entry = data.curricula.find((item) => item.id === id);
  if (!entry) throw new Error("Cette version du programme est introuvable.");
  return entry;
}

function draftCurriculum(data: TeachingData, id: string) {
  const draft = findCurriculum(data, id);
  if (draft.status !== "draft") throw new Error("Seul un brouillon peut être modifié.");
  return draft;
}

function validNumber(value: number, min: number, max: number) {
  return Number.isFinite(value) && value >= min && value <= max && Math.abs(value * 100 - Math.round(value * 100)) < 1e-8;
}

function curriculumDetails(input: { label: string; description: string }) {
  const label = input.label.trim();
  const description = input.description.trim();
  if (!label || label.length > 120 || description.length > 500) throw new Error("Vérifiez l’intitulé et la description.");
  return { label, description };
}

function checkRow(data: TeachingData, curriculum: Curriculum, input: CurriculumRowInput, rowId?: string): CurriculumRow {
  const { program } = programAndYear(curriculum.programId, curriculum.yearId);
  const level = program.levels.find(({ number, archived }) => number === input.level && !archived);
  const period = semesters(curriculum.yearId).find(({ id }) => id === input.periodId);
  const unit = data.units.find(({ id, archived, programId }) => id === input.unitId && !archived && (!programId || programId === program.id));
  const subject = mockSubjects.list().find(({ id, archived, programId }) => id === input.subjectId && !archived && (!programId || programId === program.id));
  if (!level || !period || !unit || !subject || !unit.subjectIds.includes(subject.id)) {
    throw new Error("Vérifiez le niveau, le semestre et l’EC rattaché à une UE active.");
  }
  if (!validNumber(input.credits, 0, 60) || !validNumber(input.coefficient, 0.01, 100)
    || !validNumber(input.hours, 0.01, 999) || !validNumber(input.minimumGrade, 0, 20)) {
    throw new Error("Vérifiez les crédits, le coefficient, les heures et la note minimale sur 20.");
  }
  if (curriculum.rows.some((entry) => entry.id !== rowId && entry.level === input.level && entry.periodId === input.periodId && entry.subjectId === input.subjectId)) {
    throw new Error("Cet EC figure déjà à ce niveau et dans ce semestre.");
  }
  return { ...input, id: rowId ?? crypto.randomUUID(), levelLabel: level.label, periodLabel: period.label,
    unitLabel: unit.label, subjectLabel: subject.label };
}

export const mockCurricula = {
  list,
  reset() { localStorage.removeItem(storageKey); },

  saveUnit(input: TeachingUnit, actorId: string, existingId?: string) {
    const data = list();
    const entry = { ...input, id: existingId ?? input.id.trim().toUpperCase(), label: input.label.trim(), subjectIds: [...new Set(input.subjectIds)] };
    const existing = data.units.find(({ id }) => id === entry.id);
    if (!/^[A-Z0-9][A-Z0-9-]{0,19}$/.test(entry.id) || !entry.label || entry.label.length > 120) {
      throw new Error("Renseignez un code de 1 à 20 lettres, chiffres ou tirets et un intitulé de 120 caractères au maximum.");
    }
    if (Boolean(existingId) !== Boolean(existing)) throw new Error(existingId ? "Cette UE est introuvable." : "Ce code d’UE est déjà utilisé.");
    if (entry.programId && !mockAcademicStructure.list().programs.some(({ id, archived }) =>
      id === entry.programId && (!archived || existing?.programId === id))) throw new Error("Choisissez une formation disponible.");
    const subjects = mockSubjects.list();
    if (entry.subjectIds.some((id) => !subjects.some((subject) => subject.id === id
      && (!subject.archived || existing?.subjectIds.includes(id))
      && (!entry.programId || !subject.programId || entry.programId === subject.programId)))) {
      throw new Error("Retirez les EC incompatibles avec la formation choisie.");
    }
    data.units = existing ? data.units.map((unit) => unit.id === entry.id ? entry : unit) : [entry, ...data.units];
    write(data, actorId, entry.label, existing ? "UE modifiée" : "UE créée");
    return data;
  },

  create(input: { programId: string; yearId: string; label: string; description: string; sourceId?: string }, actorId: string) {
    const data = list();
    const { program } = programAndYear(input.programId, input.yearId);
    const { label, description } = curriculumDetails(input);
    const source = input.sourceId ? findCurriculum(data, input.sourceId) : undefined;
    if (source && source.programId !== program.id) throw new Error("Sélectionnez une version de cette formation.");
    const version = Math.max(0, ...data.curricula.filter(({ programId }) => programId === program.id).map((entry) => entry.version)) + 1;
    const curriculum: Curriculum = {
      id: program.id + "-v" + version, programId: program.id, programLabel: program.label, version, label, description,
      yearId: input.yearId, status: "draft", basedOn: source?.id, rows: [],
    };
    if (source) {
      const sourcePeriods = semesters(source.yearId);
      const targetPeriods = semesters(curriculum.yearId);
      curriculum.rows = source.rows.map((row) => {
        const target = targetPeriods[sourcePeriods.findIndex(({ id }) => id === row.periodId)];
        if (!target && source.yearId !== curriculum.yearId) {
          throw new Error("Configurez les semestres correspondants dans le calendrier de l’année choisie.");
        }
        return { ...row, id: crypto.randomUUID(), periodId: target?.id ?? row.periodId, periodLabel: target?.label ?? row.periodLabel };
      });
    }
    data.curricula.unshift(curriculum);
    write(data, actorId, label, "Programme V" + version + (source ? " dupliqué" : " créé"));
    return curriculum;
  },

  updateDetails(id: string, input: { label: string; description: string }, actorId: string) {
    const data = list();
    const curriculum = draftCurriculum(data, id);
    Object.assign(curriculum, curriculumDetails(input));
    return write(data, actorId, curriculum.label, "Identification du brouillon modifiée");
  },

  saveRow(id: string, input: CurriculumRowInput, actorId: string, rowId?: string) {
    const data = list();
    const curriculum = draftCurriculum(data, id);
    if (rowId && !curriculum.rows.some(({ id }) => id === rowId)) throw new Error("Cet EC est introuvable dans la version.");
    const row = checkRow(data, curriculum, input, rowId);
    curriculum.rows = rowId ? curriculum.rows.map((item) => item.id === rowId ? row : item) : [...curriculum.rows, row];
    return write(data, actorId, curriculum.label, "EC paramétré · " + row.subjectLabel);
  },

  removeRow(id: string, rowId: string, actorId: string) {
    const data = list();
    const curriculum = draftCurriculum(data, id);
    const row = curriculum.rows.find(({ id }) => id === rowId);
    if (!row) throw new Error("Cet EC est introuvable dans la version.");
    curriculum.rows = curriculum.rows.filter(({ id }) => id !== rowId);
    return write(data, actorId, curriculum.label, "EC retiré · " + row.subjectLabel);
  },

  transition(id: string, expected: CurriculumStatus, actorId: string, returnToDraft = false) {
    const data = list();
    const curriculum = findCurriculum(data, id);
    if (curriculum.status !== expected) throw new Error("Le statut de cette version a changé.");
    const next = returnToDraft ? (expected === "review" || expected === "approved" ? "draft" : null) : nextCurriculumStatus[expected];
    if (!next) throw new Error("Cette transition est indisponible.");
    if (next === "review" || next === "approved" || next === "published") {
      programAndYear(curriculum.programId, curriculum.yearId);
      if (!curriculum.rows.length) throw new Error("Ajoutez au moins un EC avant de poursuivre.");
      curriculum.rows = curriculum.rows.map((row) => checkRow(data, curriculum, row, row.id));
    }
    if (next === "published") {
      const current = data.curricula.find((item) => item.id !== id && item.programId === curriculum.programId
        && item.yearId === curriculum.yearId && item.status === "published");
      if (current) current.status = "archived";
    }
    curriculum.status = next;
    return write(data, actorId, curriculum.label, "V" + curriculum.version + " · " + curriculumStatuses[next]);
  },
};
