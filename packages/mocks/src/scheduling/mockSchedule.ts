import { enrollmentYears, mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockAudit } from "../audit/mockAudit";
import { mockOffers } from "../teaching/mockOffers";
import { activityTypes, scopeKey } from "../teaching/offerModels";
import { mockTeachers } from "../teachers/mockTeachers";
import { initialPlans, initialRooms, initialSlots } from "./scheduleFixtures";
import { scheduleIssues } from "./scheduleConflicts";
import { addDays, dayOfWeek, isClock, isDay, recurrences, roomTypes, timeOverlap, type Occurrence,
  type PlanStatus, type Room, type RoomClosure, type ScheduleIssue, type SchedulePlan, type SessionInput, type Slot } from "./scheduleModels";

const key = "inedit.admin.demo.schedule.v1";
interface ScheduleData { rooms: Room[]; slots: Slot[]; closures: RoomClosure[]; plans: SchedulePlan[] }

function list(): ScheduleData {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) as ScheduleData :
    { rooms: structuredClone(initialRooms), slots: structuredClone(initialSlots), closures: [], plans: structuredClone(initialPlans) };
}

function write(data: ScheduleData, actorId: string, target: string, detail: string) {
  localStorage.setItem(key, JSON.stringify(data));
  mockAudit.record({ actorId, action: "TIMETABLE_UPDATED", outcome: "recorded", target, detail });
  return data;
}

export function schedulePlan(data: ScheduleData, yearId: string): SchedulePlan {
  return data.plans.find((plan) => plan.yearId === yearId) ?? { yearId, status: "draft", occurrences: [], versions: [] };
}

function editablePlan(data: ScheduleData, yearId: string) {
  if (!enrollmentYears().includes(yearId)) throw new Error("Cette année universitaire est en consultation.");
  const plan = schedulePlan(data, yearId);
  if (!data.plans.includes(plan)) data.plans.push(plan);
  return plan;
}

function draftPlan(data: ScheduleData, yearId: string) {
  const plan = editablePlan(data, yearId);
  if (plan.status !== "draft") throw new Error("Ouvrez un brouillon avant de modifier le planning.");
  return plan;
}

function roomAvailable(data: ScheduleData, id: string) {
  const room = data.rooms.find((entry) => entry.id === id && !entry.archived);
  if (!room) throw new Error("Sélectionnez une salle active.");
  return room;
}

function validTime(start: string, end: string) {
  if (!isClock(start) || !isClock(end) || start >= end) throw new Error("L’heure de fin doit être après l’heure de début.");
}

function identity<T extends { id: string; label: string }>(input: T, items: readonly T[], current?: string) {
  const id = current ?? input.id.trim().toUpperCase();
  const label = input.label.trim();
  if (!/^[A-Z0-9][A-Z0-9-]{0,19}$/.test(id) || !label || label.length > 120) throw new Error("Vérifiez le code et l’intitulé.");
  if (Boolean(current) !== items.some((item) => item.id === id)) throw new Error(current ? "Cette entrée n’existe plus." : "Ce code est déjà utilisé.");
  return { ...input, id, label };
}

function blockingIssue(issues: ScheduleIssue[], entries?: Set<string>) {
  const issue = issues.find(({ severity, occurrenceId }) => severity === "error" && (!entries || entries.has(occurrenceId)));
  if (issue) throw new Error(issue.message);
}

export function scheduledOffers(yearId: string) {
  return mockOffers.list().filter((item) => item.yearId === yearId && (item.status === "open" || item.status === "running"));
}

function buildOccurrences(data: ScheduleData, yearId: string, input: SessionInput, identify: (date: string) => string) {
  if (!enrollmentYears().includes(yearId)) throw new Error("Cette année universitaire est en consultation.");
  const offer = scheduledOffers(yearId).find(({ id }) => id === input.offerId);
  const activity = offer?.activities.find(({ id }) => id === input.activityId);
  const teacher = offer?.team.find(({ teacherId }) => teacherId === input.teacherId);
  const slot = data.slots.find(({ id, archived }) => id === input.slotId && !archived);
  const room = roomAvailable(data, input.roomId);
  if (!offer || !activity || !teacher || !slot || !Object.hasOwn(recurrences, input.recurrence)) {
    throw new Error("Choisissez un enseignement ouvert, une activité, un enseignant affecté et un créneau valide.");
  }
  if (!mockTeachers.list().teachers.some(({ id, status }) => id === teacher.teacherId && status === "active")) {
    throw new Error("Cet enseignant n’est plus actif.");
  }
  const targets = input.targetKey ? offer.targets.filter((entry) => scopeKey(entry) === input.targetKey) : offer.targets;
  if (!targets.length) throw new Error("Sélectionnez un public de l’enseignement.");
  const end = input.recurrence === "once" ? input.startDate : input.endDate;
  if (!isDay(input.startDate) || !isDay(end) || input.startDate > end || input.startDate < offer.start || end > offer.end) {
    throw new Error("Les dates doivent rester dans le semestre de l’enseignement.");
  }
  if (dayOfWeek(input.startDate) !== slot.weekday) throw new Error("La première séance doit correspondre au jour du créneau.");
  const base = {
    offerId: offer.id, subject: offer.subjectLabel, activityId: activity.id, activity: activityTypes[activity.type] + " · " + activity.label,
    teacherId: teacher.teacherId, teacherName: teacher.name, roomId: room.id, roomLabel: room.label,
    targets, start: slot.start, end: slot.end, status: "scheduled" as const,
  };
  const step = input.recurrence === "weekly" ? 7 : 14;
  const entries: Occurrence[] = [];
  const skipped: string[] = [];
  const holidays = mockAcademicYears.list().find(({ id }) => id === yearId)?.entries.filter(({ kind }) => kind === "holiday") ?? [];
  for (let date = input.startDate; date <= end; date = addDays(date, step)) {
    if (input.recurrence !== "once" && holidays.some(({ start, end }) => start <= date && date <= end)) skipped.push(date);
    else entries.push({ ...base, date, id: identify(date) });
  }
  if (!entries.length) throw new Error("Toutes les dates de cette récurrence tombent pendant des congés.");
  return { entries, skipped };
}

export const mockSchedule = {
  list,
  reset() { localStorage.removeItem(key); },

  saveRoom(input: Room, actorId: string, id?: string) {
    const data = list();
    const item = identity(input, data.rooms, id);
    item.campus = input.campus.trim();
    item.building = input.building.trim();
    item.equipment = input.equipment.trim();
    if (!item.campus || item.campus.length > 100 || !item.building || item.building.length > 100 || item.equipment.length > 200
      || !Number.isInteger(item.seats) || item.seats < 1 || item.seats > 9999 || !Object.hasOwn(roomTypes, item.type)) {
      throw new Error("Vérifiez le campus, le bâtiment, le type et la capacité.");
    }
    data.rooms = id ? data.rooms.map((room) => room.id === id ? item : room) : [...data.rooms, item];
    return write(data, actorId, item.label, "Salle enregistrée");
  },

  saveSlot(input: Slot, actorId: string, id?: string) {
    const data = list();
    const item = identity(input, data.slots, id);
    validTime(item.start, item.end);
    if (!Number.isInteger(item.weekday) || item.weekday < 0 || item.weekday > 6) throw new Error("Choisissez un jour valide.");
    if (!item.archived && data.slots.some((entry) => entry.id !== id && !entry.archived && entry.weekday === item.weekday
      && entry.start === item.start && entry.end === item.end)) throw new Error("Un créneau actif possède déjà ces horaires.");
    data.slots = id ? data.slots.map((slot) => slot.id === id ? item : slot) : [...data.slots, item];
    return write(data, actorId, item.label, "Créneau enregistré");
  },

  saveClosure(input: Omit<RoomClosure, "id">, actorId: string) {
    const data = list();
    const room = roomAvailable(data, input.roomId);
    const reason = input.reason.trim();
    validTime(input.start, input.end);
    if (!isDay(input.date) || !reason || reason.length > 200) throw new Error("Renseignez une date et un motif.");
    if (data.closures.some((entry) => entry.roomId === room.id && entry.date === input.date && timeOverlap(entry, input))) {
      throw new Error("Cette indisponibilité chevauche une fermeture existante.");
    }
    data.closures.push({ ...input, id: crypto.randomUUID(), reason });
    return write(data, actorId, room.label, "Salle indisponible · " + reason);
  },

  removeClosure(id: string, actorId: string) {
    const data = list();
    const entry = data.closures.find((item) => item.id === id);
    if (!entry) throw new Error("Cette indisponibilité n’existe plus.");
    data.closures = data.closures.filter((item) => item.id !== id);
    return write(data, actorId, entry.roomId, "Indisponibilité retirée");
  },

  preview(yearId: string, input: SessionInput) {
    const data = list();
    const plan = schedulePlan(data, yearId);
    const { entries, skipped } = buildOccurrences(data, yearId, input, (date) => "preview-" + date);
    const ids = new Set(entries.map(({ id }) => id));
    const issues = scheduleIssues([...plan.occurrences, ...entries], data.rooms, data.closures, yearId)
      .filter(({ occurrenceId }) => ids.has(occurrenceId));
    return { entries, issues, skipped };
  },

  create(yearId: string, input: SessionInput, actorId: string) {
    const data = list();
    const plan = draftPlan(data, yearId);
    const series = crypto.randomUUID();
    const { entries } = buildOccurrences(data, yearId, input, (date) => series + "-" + date);
    const all = [...plan.occurrences, ...entries];
    blockingIssue(scheduleIssues(all, data.rooms, data.closures, yearId), new Set(entries.map(({ id }) => id)));
    plan.occurrences = all;
    return write(data, actorId, yearId, entries.length + " séance(s) planifiée(s) · " + entries[0].subject);
  },

  modify(yearId: string, id: string, input: { status: "moved" | "cancelled"; date: string; start: string; end: string; roomId: string; reason: string }, actorId: string) {
    const data = list();
    const plan = draftPlan(data, yearId);
    const current = plan.occurrences.find((entry) => entry.id === id && entry.status !== "cancelled");
    if (!current) throw new Error("Cette séance n’est plus modifiable.");
    const reason = input.reason.trim();
    if (!reason || reason.length > 200) throw new Error("Renseignez le motif de modification.");
    const { date, start, end, roomLabel } = current;
    const update: Occurrence = { ...current, status: input.status, reason, previous: { date, start, end, roomLabel } };
    const others = plan.occurrences.filter((entry) => entry.id !== id);
    if (input.status === "moved") {
      const offer = mockOffers.list().find(({ id }) => id === current.offerId);
      const room = roomAvailable(data, input.roomId);
      validTime(input.start, input.end);
      if (!offer || !isDay(input.date) || input.date < offer.start || input.date > offer.end) throw new Error("Le report doit rester dans le semestre.");
      Object.assign(update, { date: input.date, start: input.start, end: input.end, roomId: room.id, roomLabel: room.label });
      blockingIssue(scheduleIssues([...others, update], data.rooms, data.closures, yearId), new Set([id]));
    }
    plan.occurrences = plan.occurrences.map((entry) => entry.id === id ? update : entry);
    return write(data, actorId, current.subject, (input.status === "moved" ? "Séance reportée · " : "Séance annulée · ") + reason);
  },

  transition(yearId: string, expected: PlanStatus, next: PlanStatus, actorId: string) {
    const data = list();
    const plan = editablePlan(data, yearId);
    const forward = { draft: "review", review: "approved", approved: "published", published: "draft" } as const;
    if (plan.status !== expected || (next !== forward[expected] && !(next === "draft" && (expected === "review" || expected === "approved")))) {
      throw new Error("Ce changement d’état est indisponible.");
    }
    if (next !== "draft") {
      if (!plan.occurrences.length) throw new Error("Ajoutez une séance avant de poursuivre.");
      blockingIssue(scheduleIssues(plan.occurrences, data.rooms, data.closures, yearId));
      const offers = mockOffers.list();
      if (plan.occurrences.some((entry) => entry.status !== "cancelled" && !offers.some((offer) => offer.id === entry.offerId
        && (offer.status === "open" || offer.status === "running" || offer.status === "completed")
        && offer.activities.some(({ id }) => id === entry.activityId) && offer.team.some(({ teacherId }) => teacherId === entry.teacherId)
        && entry.date >= offer.start && entry.date <= offer.end))) {
        throw new Error("Un enseignement, une activité ou une affectation n’est plus valide.");
      }
    }
    if (next === "published") plan.versions.unshift({ number: (plan.versions[0]?.number ?? 0) + 1,
      publishedAt: new Date().toISOString(), actorId, occurrences: structuredClone(plan.occurrences) });
    plan.status = next;
    return write(data, actorId, yearId, next === "published" ? "Planning publié · V" + plan.versions[0].number : "Planning · " + next);
  },
};
