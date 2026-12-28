import type { OfferTarget } from "../teaching/offerModels";

export const roomTypes = { lecture: "Amphithéâtre", classroom: "Salle de cours", lab: "Laboratoire" } as const;
export const weekdays = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
export const recurrences = { once: "Une fois", weekly: "Chaque semaine", fortnightly: "Toutes les deux semaines" } as const;
export const planStatuses = { draft: "Brouillon", review: "En vérification", approved: "Validé", published: "Publié" } as const;
export type PlanStatus = keyof typeof planStatuses;

export interface Room {
  id: string; label: string; campus: string; building: string; type: keyof typeof roomTypes;
  seats: number; equipment: string; archived: boolean;
}
export interface Slot { id: string; label: string; weekday: number; start: string; end: string; archived: boolean }
export interface RoomClosure { id: string; roomId: string; date: string; start: string; end: string; reason: string }

export interface SessionInput {
  offerId: string; activityId: string; teacherId: string; roomId: string; slotId: string;
  startDate: string; endDate: string; recurrence: keyof typeof recurrences; targetKey: string;
}
export interface Occurrence {
  id: string; offerId: string; subject: string; activityId: string; activity: string;
  teacherId: string; teacherName: string; roomId: string; roomLabel: string; targets: OfferTarget[];
  date: string; start: string; end: string; status: "scheduled" | "moved" | "cancelled"; reason?: string;
  previous?: Pick<Occurrence, "date" | "start" | "end" | "roomLabel">;
}
export interface PlanVersion { number: number; publishedAt: string; actorId: string; occurrences: Occurrence[] }
export interface SchedulePlan { yearId: string; status: PlanStatus; occurrences: Occurrence[]; versions: PlanVersion[] }
export interface ScheduleIssue { severity: "error" | "warning"; occurrenceId: string; message: string }

export const isClock = (value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);

export function isDay(value: string) {
  const date = new Date(value + "T00:00:00Z");
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function addDays(value: string, days: number) {
  const date = new Date(value + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function dayOfWeek(value: string) {
  return new Date(value + "T00:00:00Z").getUTCDay();
}

export function monday(value: string) {
  return addDays(value, -((dayOfWeek(value) + 6) % 7));
}

export function timeOverlap(a: { start: string; end: string }, b: { start: string; end: string }) {
  return a.start < b.end && b.start < a.end;
}
