import { enrollmentStatuses, studentNumber, type Enrollment, type Student } from "./models";

export interface AcademicEvent {
  id: string;
  year: string;
  date: string;
  title: string;
  description: string;
  label: string;
  kind: "admission" | "enrollment" | "result";
  enrollment: Enrollment;
}

export function academicEvents(student: Student): AcademicEvent[] {
  const enrollments = [...student.enrollments].sort((a, b) => a.year.localeCompare(b.year));
  const earliest = enrollments[0];
  return [
    ...(earliest ? [{
      id: earliest.year + "-admission", year: earliest.year, date: earliest.date, title: "Admission initiale",
      description: "Ouverture du dossier universitaire et admission en " + earliest.program.toLocaleLowerCase("fr") + ".",
      label: "Admis", kind: "admission" as const, enrollment: earliest,
    }] : []),
    ...enrollments.flatMap((enrollment): AcademicEvent[] => {
      const { year, date, level, group, program, result, status } = enrollment;
      const first = enrollment.year === earliest?.year;
      const inscription: AcademicEvent = {
        id: year + "-registration", year, date: enrollment.validatedAt ?? date, title: (first ? "Inscription" : "Réinscription") + " en L" + level,
        description: program + (group ? " · Groupe " + group : " · Groupe à attribuer"),
        label: enrollmentStatuses[status].label, kind: "enrollment", enrollment,
      };
      if (!result) return [inscription];
      return [inscription, {
        id: year + "-validation", year, date: result.date, title: "Validation de la L" + level,
        description: program + " · " + result.credits + " crédits ECTS validés",
        label: studentNumber.format(result.average) + " / 20", kind: "result", enrollment,
      }];
    }),
  ].sort((a, b) => b.year.localeCompare(a.year) || b.date.localeCompare(a.date) || b.kind.localeCompare(a.kind));
}

export function cumulativeAverage(enrollments: readonly Enrollment[]) {
  const results = enrollments.flatMap(({ result }) => result ? [result] : []);
  const credits = results.reduce((sum, entry) => sum + entry.credits, 0);
  return credits ? results.reduce((sum, entry) => sum + entry.average * entry.credits, 0) / credits : null;
}
