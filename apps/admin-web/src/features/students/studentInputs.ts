import { mockAcademicStructure, programsForEnrollment } from "../academic-structure/mockAcademicStructure";
import { enrollmentYears } from "./annualEnrollment";
import type { Student } from "./models";

export type StudentIdentity = Pick<Student, "name" | "email" | "phone" | "birthDate" | "city" | "scholarship">;
export interface NewStudent extends StudentIdentity { faculty: string; year: string; level: number }

export function normalizeIdentity(input: StudentIdentity): StudentIdentity {
  return { name: input.name.trim().replace(/\s+/g, " "), email: input.email.trim().toLowerCase(),
    phone: input.phone?.trim() || null, city: input.city.trim(), birthDate: input.birthDate.trim(), scholarship: input.scholarship };
}

export function identityErrors(input: StudentIdentity, emails: ReadonlySet<string>) {
  const errors: string[] = [];
  if (!input.name || input.name.length > 120) errors.push("Renseignez un nom complet de 120 caractères au maximum.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email) || input.email.length > 254) errors.push("Renseignez une adresse e-mail valide.");
  else if (emails.has(input.email)) errors.push("Cette adresse e-mail est déjà utilisée.");
  if (input.birthDate) {
    const date = new Date(input.birthDate + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input.birthDate) || !Number.isFinite(date.getTime())
      || date.toISOString().slice(0, 10) !== input.birthDate || date > new Date()) errors.push("Renseignez une date de naissance valide et passée (AAAA-MM-JJ).");
  }
  if (input.city.length > 100 || (input.phone?.length ?? 0) > 35) errors.push("La ville ou le téléphone dépasse la longueur autorisée.");
  return errors;
}

export function academicErrors(input: Pick<NewStudent, "faculty" | "year" | "level">, years = enrollmentYears(),
  programs = programsForEnrollment(mockAcademicStructure.list())) {
  const errors: string[] = [];
  const program = programs.find(({ id }) => id === input.faculty);
  if (!program) errors.push("Formation inconnue.");
  if (!years.includes(input.year)) errors.push("Année universitaire indisponible pour une nouvelle inscription.");
  if (program && !program.levels.some(({ number, archived }) => number === input.level && !archived)) {
    errors.push("Choisissez un niveau actif de cette formation.");
  }
  return errors;
}
