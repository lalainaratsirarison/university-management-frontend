import { academicErrors, identityErrors, normalizeIdentity, type NewStudent, type StudentIdentity } from "./studentInputs";
import { studentAccountId } from "../accounts/fixtures";
import { mockAudit } from "../audit/mockAudit";
import { mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import { initialPrograms } from "../academic-structure/structureFixtures";
import { publishedCurriculum } from "../teaching/mockCurricula";
import { availableSeats, enrollmentBlock, enrollmentYears, selectedAssignment, type EnrollmentDraft } from "./annualEnrollment";
import { currentAcademicYear, previousAcademicYear, type Enrollment, type Student, type StudentStatus } from "./models";

export const studentsKey = ["admin", "students"] as const;
const storageKey = "inedit.admin.demo.enrollments.v1";
const dossiersKey = "inedit.admin.demo.student-records.v1";
const programs = {
  sciences: [["INF301", "Algorithmique et graphes"], ["INF302", "Systèmes et réseaux"], ["INF303", "Bases de données"]],
  economics: [["GES301", "Analyse financière"], ["GES302", "Économie appliquée"], ["GES303", "Contrôle de gestion"]],
  law: [["DRO301", "Droit administratif"], ["DRO302", "Droit des obligations"], ["DRO303", "Institutions publiques"]],
} as const;

type StudentFixture = [id: string, name: string, faculty: keyof typeof programs, level: number, status: StudentStatus, scholarship?: boolean];

const fixtures: readonly StudentFixture[] = [
  ["ETU-2401842", "Camille Dupont", "sciences", 3, "enrolled", true],
  ["ETU-2401848", "Léa Moreau", "law", 3, "enrolled", true],
  ["ETU-2502001", "Inès Benali", "economics", 1, "admitted"],
  ["ETU-2502015", "Marc Delcourt", "sciences", 1, "admitted"],
  ["ETU-2401872", "Noémie Laurent", "economics", 3, "enrolled"],
  ["ETU-2502103", "Antoine Lefèvre", "law", 1, "admitted"],
  ["ETU-2602105", "Aina Rakoto", "sciences", 2, "enrolled", true],
  ["ETU-2602110", "Salomé Bernard", "economics", 2, "enrolled"],
  ["ETU-2602112", "Louis André", "law", 2, "suspended"],
  ["ETU-2602116", "Miora Rasoanaivo", "sciences", 2, "enrolled"],
  ["ETU-2602118", "Émile Rousseau", "economics", 1, "enrolled"],
  ["ETU-2602120", "Nora Martin", "law", 2, "enrolled"],
  ["ETU-2602121", "Mialy Rajaona", "sciences", 1, "enrolled"],
  ["ETU-2602122", "Tiana Rakoto", "sciences", 1, "enrolled"],
];

const records: readonly Student[] = fixtures.map(([id, name, faculty, level, status, scholarship = false], index) => {
  const profile = initialPrograms.find(({ id }) => id === faculty)!;
  const assessed = status !== "admitted";
  const grades = assessed ? programs[faculty].map(([code, course], i) => ({
    code, course, credits: i === 2 ? 4 : 6, weight: i === 2 ? 2 : 3, grade: 9 + ((index * 7 + i * 9 + 15) % 43) / 5,
  })) : [];
  const demoGroup = id === "ETU-2602121" || id === "ETU-2602122";
  const enrollment: Enrollment = {
    year: currentAcademicYear, faculty, program: profile.label, level,
    group: demoGroup ? "TD-01" : status === "admitted" ? null : level + (index % 2 ? "B" : "A"),
    assignment: demoGroup ? { classId: "A", waveId: "main", groupId: "TD-01", classLabel: "Classe A", waveLabel: "Vague 1 – Septembre" } : undefined,
    status: status === "admitted" ? "pending" : status === "suspended" ? "suspended" : "active",
    date: "2026-09-07",
  };
  const emailName = name.normalize("NFD").replace(/\p{Diacritic}/gu, "").replaceAll(" ", ".").toLowerCase();
  return {
    id, accountId: id === "ETU-2602121" ? studentAccountId : undefined, name, email: emailName + "@etu.example.test", phone: index % 3 === 0 ? null : "+261 00 00 000 " + String(index).padStart(2, "0"),
    birthDate: (2006 - level) + "-05-" + String(index + 10).padStart(2, "0"),
    city: index % 2 ? "Antsirabe" : "Antananarivo", status, scholarship, grades,
    enrollments: [enrollment, ...Array.from({ length: level - 1 }, (_, offset): Enrollment => {
      const start = 2025 - offset;
      return {
        ...enrollment, year: offset === 0 ? previousAcademicYear : start + "–" + (start + 1), status: "completed",
        level: level - 1 - offset, group: (level - 1 - offset) + "A", date: start + "-09-08",
        result: { average: 12 + ((index + offset) % 13) / 3, credits: 60, date: (start + 1) + "-06-24" },
      };
    })],
    attendance: assessed ? { classes: 50, justified: 1 + index % 3, unjustified: index % 4 === 0 ? 1 : 0 } : null,
    credits: (level - 1) * 60 + grades.filter(({ grade }) => grade >= 10).reduce((sum, { credits }) => sum + credits, 0),
    documents: assessed ? [
      { id: "enrollment", title: "Attestation de scolarité", date: "2026-09-08", status: "verified", description: "Attestation associée à l’inscription annuelle " + currentAcademicYear + "." },
      { id: "transcript", title: "Relevé de notes", date: "2026-12-15", status: "verified", description: "Relevé simulé du premier semestre." },
    ] : index % 2 ? [] : [
      { id: "receipt", title: "Pièce justificative d’inscription", date: "2026-09-07", status: "review", description: "Pièce déclarée dans le dossier de préinscription." },
    ],
  };
});

interface ConfirmedEnrollment { studentId: string; enrollment: Enrollment }

function confirmed(): ConfirmedEnrollment[] {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) as ConfirmedEnrollment[] : [];
}

interface StudentRecordChanges {
  created: Student[];
  edited: Record<string, StudentIdentity & { suspended: boolean }>;
}

function readRecords(): StudentRecordChanges {
  const saved = localStorage.getItem(dossiersKey);
  return saved ? JSON.parse(saved) as StudentRecordChanges : { created: [], edited: {} };
}

function writeRecords(changes: StudentRecordChanges) {
  localStorage.setItem(dossiersKey, JSON.stringify(changes));
}

function list(): readonly Student[] {
  const saved = confirmed();
  const changes = readRecords();
  const openedYears = new Set(mockAcademicYears.list().filter(({ status }) => status !== "planned").map(({ id }) => id));
  return [...records, ...changes.created].map((record): Student => {
    const edit = changes.edited[record.id];
    const student: Student = edit ? { ...record, ...edit, status: edit.suspended ? "suspended" : record.status === "suspended" ? "enrolled" : record.status } : record;
    const updates = saved.filter(({ studentId }) => studentId === student.id).map(({ enrollment }) => enrollment);
    if (!updates.length) return student;
    return {
      ...student,
      status: student.status === "admitted" && updates.some(({ year }) => openedYears.has(year)) ? "enrolled" : student.status,
      enrollments: [...updates, ...student.enrollments.filter((entry) => !updates.some(({ year }) => year === entry.year))]
        .sort((a, b) => b.year.localeCompare(a.year)),
    };
  });
}

function insert(inputs: readonly NewStudent[]): { student?: Student; errors: string[] }[] {
  const changes = readRecords();
  const students = list();
  const years = enrollmentYears();
  const catalog = programsForEnrollment(mockAcademicStructure.list());
  const byId = new Map(catalog.map((program) => [program.id, program]));
  const emails = new Set(students.map(({ email }) => email.toLowerCase()));
  const ids = new Set(students.map(({ id }) => id));
  let index = 1;
  const date = new Date().toISOString().slice(0, 10);
  const results = inputs.map((raw) => {
    const input = { ...raw, ...normalizeIdentity(raw) };
    const errors = [...identityErrors(input, emails), ...academicErrors(input, years, catalog)];
    if (errors.length) return { errors };
    const program = byId.get(input.faculty)!;
    let id: string;
    do { id = "ETU-DEMO-" + String(index++).padStart(4, "0"); } while (ids.has(id));
    ids.add(id);
    emails.add(input.email);
    const student: Student = {
      id, ...normalizeIdentity(input), status: "admitted", grades: [], attendance: null, credits: 0, documents: [],
      enrollments: [{ year: input.year, faculty: input.faculty, program: program.label,
        level: input.level, levelLabel: program.levels.find(({ number }) => number === input.level)?.label,
        group: null, status: "pending", date }],
    };
    changes.created.push(student);
    return { student, errors };
  });
  if (results.some(({ student }) => student)) writeRecords(changes);
  return results;
}

export const mockStudents = {
  list,

  async create(input: NewStudent, actorId: string) {
    const result = insert([input])[0];
    if (!result.student) throw new Error(result.errors.join(" "));
    mockAudit.record({ action: "STUDENT_CREATED", actorId, outcome: "success", target: result.student.name, detail: result.student.id });
    return result.student;
  },

  async update(id: string, input: StudentIdentity & { suspended: boolean }, actorId: string) {
    const students = list();
    const student = students.find((entry) => entry.id === id);
    if (!student) throw new Error("Ce dossier étudiant n’est plus disponible.");
    const identity = normalizeIdentity(input);
    const emails = new Set(students.filter((entry) => entry.id !== id).map(({ email }) => email.toLowerCase()));
    const errors = identityErrors(identity, emails);
    if (errors.length) throw new Error(errors.join(" "));
    const changes = readRecords();
    changes.edited[id] = { ...identity, suspended: input.suspended };
    writeRecords(changes);
    mockAudit.record({ action: "STUDENT_UPDATED", actorId, outcome: "success", target: identity.name, detail: id });
  },

  async importStudents(rows: readonly { line: number; input: NewStudent }[], actorId: string) {
    const results = insert(rows.map(({ input }) => input)).map((result, index) => ({ ...result, line: rows[index].line }));
    const count = results.filter(({ student }) => student).length;
    if (count) mockAudit.record({ action: "STUDENTS_IMPORTED", actorId, outcome: "success",
      target: "Import CSV étudiants", detail: count + " dossiers créés" });
    return results;
  },

  async confirmEnrollment(draft: EnrollmentDraft, actorId: string) {
    const students = list();
    const student = students.find(({ id }) => id === draft.studentId);
    if (!student) throw new Error("Ce dossier étudiant n’est plus disponible.");
    const structure = mockAcademicStructure.list();
    const catalog = programsForEnrollment(structure);
    const errors = academicErrors(draft, enrollmentYears(), catalog);
    if (errors.length) throw new Error(errors.join(" "));
    const blocked = enrollmentBlock(student, draft.year);
    if (blocked) throw new Error(blocked);
    const { cohort, wave, group } = selectedAssignment(structure, draft);
    if (!cohort || !wave || !group || availableSeats(students, structure, draft) < 1) {
      throw new Error("L’affectation sélectionnée est complète ou indisponible. Choisissez un autre groupe.");
    }
    const program = catalog.find(({ id }) => id === draft.faculty)!;
    const curriculum = publishedCurriculum(program.id, draft.year);
    const previous = student.enrollments.find(({ year }) => year === draft.year);
    const validatedAt = new Date().toISOString().slice(0, 10);
    const enrollment: Enrollment = {
      year: draft.year, faculty: draft.faculty, program: program.label, level: draft.level,
      levelLabel: program.levels.find(({ number }) => number === draft.level)?.label,
      curriculum: curriculum && { id: curriculum.id, version: curriculum.version },
      group: group.id, status: "active", date: previous?.date ?? validatedAt, validatedAt,
      assignment: { classId: cohort.code, waveId: wave.id, groupId: group.id, classLabel: cohort.label, waveLabel: wave.label },
    };
    localStorage.setItem(storageKey, JSON.stringify([...confirmed(), { studentId: student.id, enrollment }]));
    mockAudit.record({ action: "STUDENT_ENROLLMENT_CONFIRMED", actorId, outcome: "success", target: student.name,
      detail: student.id + " · " + enrollment.year + " · " + enrollment.program + " · " + enrollment.group });
    return enrollment;
  },

  reset() {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(dossiersKey);
  },
};
