import type { Account } from "../accounts/models";
import { mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import type { AcademicStructure, Cohort } from "../academic-structure/structureModels";
import { mockAudit } from "../audit/mockAudit";
import { mockSubjects } from "../teaching/subjectCatalog";
import { publishedCurriculum } from "../teaching/mockCurricula";
import { initialAssignments, initialTeachers } from "./teacherFixtures";
import { teacherName, teacherStatuses, teacherTypes, teachingRoles, type Availability, type Teacher, type TeacherAssignment,
  type TeacherAssignmentInput, type TeacherHistory, type TeacherInput, weekdays } from "./teacherModels";

const storageKey = "inedit.admin.demo.teachers.v1";
interface TeacherData { teachers: Teacher[]; assignments: TeacherAssignment[]; history: TeacherHistory[] }

function list(): TeacherData {
  const raw = localStorage.getItem(storageKey);
  return raw ? JSON.parse(raw) as TeacherData : {
    teachers: structuredClone(initialTeachers), assignments: structuredClone(initialAssignments), history: [],
  };
}

function getTeacher(data: TeacherData, id: string) {
  const teacher = data.teachers.find((entry) => entry.id === id);
  if (!teacher) throw new Error("Ce dossier enseignant est introuvable.");
  return teacher;
}

function save(data: TeacherData, teacher: Teacher, actorId: string, action: string, detail: string) {
  const history = { id: crypto.randomUUID(), teacherId: teacher.id, actorId, at: new Date().toISOString(), action, detail };
  data.history.unshift(history);
  localStorage.setItem(storageKey, JSON.stringify(data));
  mockAudit.record({ actorId, action: "TEACHER_UPDATED", target: teacherName(teacher), detail: action + " · " + detail, outcome: "recorded" });
  return data;
}

function dateIsValid(value: string) {
  const parsed = new Date(value + "T00:00:00Z");
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function teacherAccounts(accounts: readonly Account[]) {
  return accounts.filter(({ roles, status }) => roles.includes("ENSEIGNANT") && status !== "SUSPENDU");
}

export function assignableCohorts(structure: AcademicStructure, yearIds: readonly string[]) {
  const programs = programsForEnrollment(structure);
  return structure.cohorts.filter((cohort) => (cohort.status === "active" || cohort.status === "planned") && yearIds.includes(cohort.year)
    && programs.some((program) => program.id === cohort.programId && program.levels.some((level) => level.number === cohort.level && !level.archived)));
}

export function assignmentSubjects(cohort: Pick<Cohort, "programId" | "year" | "level">) {
  const curriculum = publishedCurriculum(cohort.programId, cohort.year);
  const allowed = curriculum && new Set(curriculum.rows.filter(({ level }) => level === cohort.level).map(({ subjectId }) => subjectId));
  return mockSubjects.list().filter((subject) => !subject.archived && (!subject.programId || subject.programId === cohort.programId)
    && (!allowed || allowed.has(subject.id)));
}

export const mockTeachers = {
  list,
  reset() { localStorage.removeItem(storageKey); },

  saveTeacher(input: TeacherInput, accounts: readonly Account[], actorId: string, id?: string) {
    const data = list();
    const previous = id ? getTeacher(data, id) : undefined;
    const validated = {
      ...input, firstName: input.firstName.trim(), lastName: input.lastName.trim(), email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(), title: input.title.trim(), specialty: input.specialty.trim(),
    };
    if (!validated.firstName || !validated.lastName || validated.firstName.length > 60 || validated.lastName.length > 60
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(validated.email) || validated.email.length > 254
      || validated.phone.length > 35 || validated.title.length > 100 || validated.specialty.length > 100) {
      throw new Error("Vérifiez le nom, l’adresse e-mail et les longueurs des champs.");
    }
    if (!Object.hasOwn(teacherStatuses, input.status) || !Object.hasOwn(teacherTypes, input.type)) throw new Error("Sélectionnez un type et un statut valides.");
    const structure = mockAcademicStructure.list();
    if (!structure.departments.some((entry) => entry.id === input.departmentId
      && (entry.id === previous?.departmentId || (!entry.archived && structure.faculties.some(({ id, archived }) => id === entry.facultyId && !archived))))) {
      throw new Error("Sélectionnez un département actif.");
    }
    if (data.teachers.some((teacher) => teacher.id !== id && teacher.email === validated.email)) {
      throw new Error("Une fiche enseignant utilise déjà cette adresse e-mail.");
    }
    if (input.accountId && input.accountId !== previous?.accountId && !teacherAccounts(accounts).some(({ id }) => id === input.accountId)) {
      throw new Error("Sélectionnez un compte enseignant disponible.");
    }
    if (input.accountId && data.teachers.some((teacher) => teacher.id !== id && teacher.accountId === input.accountId)) {
      throw new Error("Ce compte est déjà rattaché à une fiche enseignant.");
    }

    const number = Math.max(0, ...data.teachers.map((teacher) => Number(teacher.id.slice(4)))) + 1;
    const teacher: Teacher = { ...validated, id: previous?.id ?? "ENS-" + String(number).padStart(4, "0"), availability: previous?.availability ?? [] };
    data.teachers = previous ? data.teachers.map((entry) => entry.id === id ? teacher : entry) : [...data.teachers, teacher];
    const detail = previous && previous.status !== teacher.status
      ? teacherStatuses[previous.status].label + " → " + teacherStatuses[teacher.status].label
      : teacher.title || teacherTypes[teacher.type];
    save(data, teacher, actorId, previous ? "Fiche modifiée" : "Fiche créée", detail);
    return teacher;
  },

  addAssignment(teacherId: string, input: TeacherAssignmentInput, actorId: string) {
    const data = list();
    const teacher = getTeacher(data, teacherId);
    if (teacher.status !== "active") throw new Error("Seul un enseignant actif peut recevoir une nouvelle affectation.");
    const structure = mockAcademicStructure.list();
    const years = mockAcademicYears.list().filter(({ status }) => status === "planned" || status === "active");
    const cohort = assignableCohorts(structure, years.map(({ id }) => id)).find(({ id }) => id === input.cohortId);
    const wave = cohort?.waves.find(({ id, archived }) => !archived && id === input.waveId);
    const year = years.find(({ id }) => id === cohort?.year);
    const program = structure.programs.find(({ id }) => id === cohort?.programId);
    const level = program?.levels.find(({ number }) => number === cohort?.level);
    const subject = cohort && assignmentSubjects(cohort).find(({ id }) => id === input.subjectId);
    if (!cohort || !program || !level || !year || !subject || (input.waveId && !wave) || !Object.hasOwn(teachingRoles, input.role)) {
      throw new Error("Vérifiez la classe, la vague, la matière et le rôle.");
    }
    if (!dateIsValid(input.start) || !dateIsValid(input.end) || input.start < year.start || input.start > input.end || input.end > year.end) {
      throw new Error("Les dates doivent être comprises dans l’année universitaire.");
    }
    if (!Number.isFinite(input.hours) || input.hours <= 0 || input.hours > 999 || !Number.isInteger(input.hours * 2)) {
      throw new Error("Indiquez un volume de 0,5 à 999 heures, par demi-heure.");
    }
    const overlapping = data.assignments.filter((entry) => !entry.closedAt && entry.cohortId === cohort.id && entry.subjectId === subject.id
      && (!entry.waveId || !input.waveId || entry.waveId === input.waveId) && entry.start <= input.end && input.start <= entry.end);
    if (overlapping.some((entry) => entry.teacherId === teacherId)) throw new Error("Une affectation identique couvre déjà cette période.");
    if (input.role === "lead" && overlapping.some(({ role }) => role === "lead")) {
      throw new Error("Un responsable est déjà affecté à cette matière et à ce public sur la période.");
    }

    const curriculum = publishedCurriculum(program.id, year.id);
    const assignment: TeacherAssignment = { ...input, id: crypto.randomUUID(), teacherId, yearId: year.id,
      programId: program.id, subjectLabel: subject.label, programLabel: program.label, levelLabel: level.label,
      curriculum: curriculum && { id: curriculum.id, version: curriculum.version },
      cohortLabel: cohort.label, waveLabel: wave?.label ?? "", closedAt: null };
    data.assignments.unshift(assignment);
    save(data, teacher, actorId, "Affectation créée", subject.label + " · " + cohort.label + " · " + year.id);
    return assignment;
  },

  closeAssignment(teacherId: string, assignmentId: string, actorId: string) {
    const data = list();
    const teacher = getTeacher(data, teacherId);
    const assignment = data.assignments.find(({ id, teacherId: owner }) => id === assignmentId && owner === teacherId);
    if (!assignment || assignment.closedAt) throw new Error("Cette affectation n’est plus ouverte.");
    if (!mockAcademicYears.list().some(({ id, status }) => id === assignment.yearId && (status === "active" || status === "planned"))) {
      throw new Error("Cette année universitaire est en consultation.");
    }
    assignment.closedAt = new Date().toISOString();
    return save(data, teacher, actorId, "Affectation clôturée", assignment.subjectLabel + " · " + assignment.yearId);
  },

  saveAvailability(teacherId: string, input: Omit<Availability, "id">, actorId: string, id?: string) {
    const data = list();
    const teacher = getTeacher(data, teacherId);
    if (teacher.status === "archived") throw new Error("Cette fiche est archivée.");
    const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    if (!Number.isInteger(input.weekday) || !weekdays[input.weekday] || !clock.test(input.start) || !clock.test(input.end) || input.start >= input.end) {
      throw new Error("Choisissez un jour et une heure de fin après l’heure de début.");
    }
    if (id && !teacher.availability.some((item) => item.id === id)) throw new Error("Ce créneau est introuvable.");
    if (teacher.availability.some((entry) => entry.id !== id && entry.weekday === input.weekday
      && entry.start < input.end && input.start < entry.end)) throw new Error("Ce créneau chevauche une disponibilité existante.");
    const entry = { ...input, id: id ?? crypto.randomUUID() };
    teacher.availability = id ? teacher.availability.map((item) => item.id === id ? entry : item) : [...teacher.availability, entry];
    return save(data, teacher, actorId, "Disponibilité enregistrée", weekdays[input.weekday] + " · " + input.start + " – " + input.end);
  },

  removeAvailability(teacherId: string, id: string, actorId: string) {
    const data = list();
    const teacher = getTeacher(data, teacherId);
    if (teacher.status === "archived") throw new Error("Cette fiche est archivée.");
    const entry = teacher.availability.find((item) => item.id === id);
    if (!entry) throw new Error("Ce créneau est introuvable.");
    teacher.availability = teacher.availability.filter((item) => item.id !== id);
    return save(data, teacher, actorId, "Disponibilité retirée", weekdays[entry.weekday] + " · " + entry.start + " – " + entry.end);
  },
};
