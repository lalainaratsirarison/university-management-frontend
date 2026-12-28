import { normalizeSearch } from "../roles/models";
import { enrollmentYears } from "./annualEnrollment";
import type { CsvFile } from "../import/csv";
export { parseCsv as parseStudentCsv, type CsvFile } from "../import/csv";
import { facultyForProgram, mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import type { Student } from "./models";
import { academicErrors, identityErrors, normalizeIdentity, type NewStudent } from "./studentInputs";

const columns = {
  firstName: { label: "Prénom", names: ["prenom", "first_name", "firstname"] },
  lastName: { label: "Nom", names: ["nom", "nom_famille", "last_name", "lastname"] },
  email: { label: "E-mail universitaire", names: ["email", "courriel", "e_mail", "email_institutionnel"] },
  faculty: { label: "Formation", names: ["formation", "programme", "filiere", "faculte", "code_formation"] },
  year: { label: "Année universitaire", names: ["annee", "annee_universitaire"] },
  level: { label: "Niveau", names: ["niveau", "niveau_etudes"] },
  city: { label: "Ville", names: ["ville", "ville_residence"] },
  birthDate: { label: "Date de naissance", names: ["date_naissance", "date_de_naissance"] },
  phone: { label: "Téléphone", names: ["telephone", "tel"] },
} as const;

export const csvColumns = columns;
type ColumnKey = keyof typeof columns;
export type CsvMapping = Partial<Record<ColumnKey, number>>;
export const requiredColumns = ["firstName", "lastName", "email", "faculty"] as const;
const columnKeys = Object.keys(columns) as ColumnKey[];
export interface PreviewRow { line: number; input: NewStudent; formation: string; errors: string[] }

export function detectMapping(headers: readonly string[]): CsvMapping {
  const normalized = headers.map((value) => normalizeSearch(value).replace(/[-\s]+/g, "_"));
  const mapping: CsvMapping = {};
  for (const key of columnKeys) {
    const index = normalized.findIndex((name) => columns[key].names.some((alias) => alias === name));
    if (index >= 0) mapping[key] = index;
  }
  return mapping;
}

export function mappingIsValid(mapping: CsvMapping) {
  const indices = Object.values(mapping);
  return requiredColumns.every((key) => mapping[key] !== undefined) && indices.length === new Set(indices).size;
}

export function previewStudents(file: CsvFile, mapping: CsvMapping, students: readonly Student[]): PreviewRow[] {
  const emails = new Set(students.map(({ email }) => email.toLowerCase()));
  const years = enrollmentYears();
  const structure = mockAcademicStructure.list();
  const programs = programsForEnrollment(structure);
  const aliases = new Map<string, string | null>();
  for (const program of programs) {
    const keys = [program.id, program.label, facultyForProgram(structure, program.id)?.label ?? ""];
    for (const key of keys.map(normalizeSearch).filter(Boolean)) {
      if (!aliases.has(key)) aliases.set(key, program.id);
      else if (aliases.get(key) !== program.id) aliases.set(key, null);
    }
  }
  return file.rows.map(({ line, cells }) => {
    const read = (key: ColumnKey) => cells[mapping[key] ?? -1]?.trim() ?? "";
    const formation = read("faculty");
    const faculty = programs.find((program) => normalizeSearch(program.id) === normalizeSearch(formation))?.id
      ?? aliases.get(normalizeSearch(formation)) ?? "";
    const identity = normalizeIdentity({
      name: [read("firstName"), read("lastName")].join(" "), email: read("email"), birthDate: read("birthDate"),
      city: read("city"), phone: read("phone"), scholarship: false,
    });
    const input: NewStudent = { ...identity, faculty, level: Number(read("level").replace(/^L/i, "") || "1"),
      year: read("year").replace(/\s*[-–]\s*/g, "–") || years[0] || "" };
    const errors = [...identityErrors(identity, emails), ...academicErrors(input, years, programs)];
    if (cells.length !== file.headers.length) errors.unshift("Nombre de colonnes différent de l’en-tête.");
    if (!read("firstName") || !read("lastName")) errors.unshift("Prénom et nom obligatoires.");
    if (!errors.length) emails.add(input.email);
    return { line, input, formation, errors };
  });
}

export const studentCsvTemplate = "\uFEFFprenom;nom;email;formation;niveau;annee;ville;date_naissance;telephone\r\n"
  + "Lova;Ranaivo;lova.ranaivo@etu.example.test;sciences;1;;Antananarivo;;\r\n";
