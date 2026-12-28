import { mockAudit } from "../audit/mockAudit";

export const initialAcademicYear = "2026–2027";
export const previousAcademicYear = "2025–2026";
const storageKey = "inedit.admin.demo.academic-years.v1";

export const yearStatuses = { planned: "Planifiée", active: "En cours", closed: "Clôturée", archived: "Archivée" } as const;
export const calendarKinds = { semester: "Semestre", registration: "Inscriptions", exams: "Examens", holiday: "Congés", event: "Événement" } as const;
export type YearStatus = keyof typeof yearStatuses;
export interface DateRange { start: string; end: string }
export interface CalendarEntry extends DateRange { id: string; label: string; kind: keyof typeof calendarKinds }
export interface AcademicYear extends DateRange {
  id: string;
  description: string;
  status: YearStatus;
  entries: CalendarEntry[];
}

const seeds: AcademicYear[] = [
  { id: "2027–2028", start: "2027-09-06", end: "2028-07-21", status: "planned", description: "", entries: [] },
  { id: initialAcademicYear, start: "2026-09-07", end: "2027-07-23", status: "active", description: "",
    entries: [
      { id: "S1", label: "Semestre 1", kind: "semester", start: "2026-09-07", end: "2027-01-29" },
      { id: "S2", label: "Semestre 2", kind: "semester", start: "2027-02-01", end: "2027-07-23" },
      { id: "INS", label: "Rentrée et inscriptions", kind: "registration", start: "2026-09-07", end: "2026-09-18" },
      { id: "EX1", label: "Session d’examens du semestre 1", kind: "exams", start: "2027-01-18", end: "2027-01-29" },
    ] },
  { id: previousAcademicYear, start: "2025-09-08", end: "2026-07-24", status: "closed", description: "", entries: [] },
];

function list(): AcademicYear[] {
  const stored = localStorage.getItem(storageKey);
  return stored ? JSON.parse(stored) as AcademicYear[] : structuredClone(seeds);
}

export function enrollmentYears() {
  return list().filter(({ status }) => status === "active" || status === "planned")
    .sort((a, b) => Number(b.status === "active") - Number(a.status === "active") || a.start.localeCompare(b.start))
    .map(({ id }) => id);
}

export function activeAcademicYear() {
  return list().find(({ status }) => status === "active")?.id;
}

export function academicDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value + "T00:00:00Z"));
}

export const transitions = {
  planned: { next: "active", label: "Activer l’année" },
  active: { next: "closed", label: "Clôturer l’année" },
  closed: { next: "archived", label: "Archiver l’année" },
  archived: null,
} as const;

function validDate(value: string) {
  const date = new Date(value + "T00:00:00Z");
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function overlaps(a: DateRange, b: DateRange) {
  return a.start <= b.end && b.start <= a.end;
}

function findYear(years: AcademicYear[], id: string) {
  const year = years.find((item) => item.id === id);
  if (!year) throw new Error("Cette année universitaire est introuvable.");
  return year;
}

function save(years: AcademicYear[], year: AcademicYear, actorId: string, detail: string) {
  localStorage.setItem(storageKey, JSON.stringify(years));
  mockAudit.record({ actorId, action: "ACADEMIC_YEAR_UPDATED", target: year.id, detail, outcome: "recorded" });
  return years;
}

export const mockAcademicYears = {
  list,
  reset() { localStorage.removeItem(storageKey); },

  saveYear(input: DateRange & { description: string }, actorId: string, id?: string) {
    const years = list();
    const existing = id === undefined ? undefined : findYear(years, id);
    if (existing && existing.status !== "planned" && existing.status !== "active") throw new Error("Cette année est en lecture seule.");
    if (!validDate(input.start) || !validDate(input.end) || input.start >= input.end) {
      throw new Error("La date de fin doit être postérieure à la date de début.");
    }
    const startYear = Number(input.start.slice(0, 4));
    const endYear = Number(input.end.slice(0, 4));
    if (endYear !== startYear + 1 || (existing && existing.id !== startYear + "–" + endYear)) {
      throw new Error("L’année universitaire doit couvrir deux années civiles consécutives et conserver son libellé.");
    }
    const yearId = startYear + "–" + endYear;
    if (!existing && years.some((year) => year.id === yearId)) throw new Error("Cette année universitaire existe déjà.");
    if (existing?.entries.some((entry) => entry.start < input.start || entry.end > input.end)) {
      throw new Error("Les dates doivent inclure toutes les périodes et tous les événements du calendrier.");
    }
    const year: AcademicYear = { ...input, description: input.description.trim(), id: yearId,
      status: existing?.status ?? "planned", entries: existing?.entries ?? [] };
    save(existing ? years.map((entry) => entry.id === yearId ? year : entry) : [year, ...years],
      year, actorId, existing ? "Dates et informations mises à jour." : "Année planifiée.");
    return year;
  },

  transition(id: string, expected: YearStatus, actorId: string) {
    const years = list();
    const year = findYear(years, id);
    const transition = transitions[year.status];
    if (year.status !== expected || !transition) throw new Error("Le statut de l’année a changé. Rechargez cette page.");
    if (transition.next === "active") {
      if (years.some(({ status }) => status === "active")) throw new Error("Clôturez l’année en cours avant d’en activer une autre.");
      if (years.some((item) => item.id !== id && item.status !== "planned" && overlaps(item, year))) {
        throw new Error("Les dates chevauchent une année déjà ouverte ou clôturée.");
      }
    }
    year.status = transition.next;
    return save(years, year, actorId, "Nouveau statut · " + yearStatuses[year.status]);
  },

  saveEntry(id: string, input: Omit<CalendarEntry, "id">, actorId: string, entryId?: string) {
    const years = list();
    const year = findYear(years, id);
    if (year.status !== "planned" && year.status !== "active") throw new Error("Ce calendrier est en lecture seule.");
    if (entryId && !year.entries.some((entry) => entry.id === entryId)) throw new Error("Cette période est introuvable.");
    const label = input.label.trim();
    if (!label) throw new Error("Ajoutez un intitulé.");
    if (!Object.hasOwn(calendarKinds, input.kind)) throw new Error("Choisissez une catégorie du calendrier.");
    if (!validDate(input.start) || !validDate(input.end) || input.end < input.start
      || input.start < year.start || input.end > year.end || (input.kind === "semester" && input.start === input.end)) {
      throw new Error("Les dates doivent former une période valide à l’intérieur de l’année.");
    }
    if (input.kind === "semester" && year.entries.some((entry) => entry.id !== entryId && entry.kind === "semester" && overlaps(input, entry))) {
      throw new Error("Ce semestre chevauche un autre semestre.");
    }
    const entry = { ...input, label, id: entryId ?? crypto.randomUUID() };
    year.entries = entryId ? year.entries.map((item) => item.id === entryId ? entry : item) : [...year.entries, entry];
    return save(years, year, actorId, (entryId ? "Calendrier modifié · " : "Ajout au calendrier · ") + label);
  },
};
