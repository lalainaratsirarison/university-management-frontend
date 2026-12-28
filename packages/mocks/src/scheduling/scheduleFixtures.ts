import { initialAcademicYear } from "../academic-years/mockAcademicYears";
import { cohortId } from "../academic-structure/structureModels";
import type { Occurrence, Room, SchedulePlan, Slot } from "./scheduleModels";

export const initialRooms: Room[] = [
  { id: "AMP-A", label: "Amphi A", campus: "Campus central", building: "Bâtiment A", type: "lecture", seats: 120, equipment: "Vidéo, sonorisation", archived: false },
  { id: "B204", label: "Salle B204", campus: "Campus central", building: "Bâtiment B", type: "classroom", seats: 48, equipment: "Tableau, vidéoprojecteur", archived: false },
  { id: "LAB-1", label: "Labo Info 1", campus: "Campus central", building: "Bâtiment C", type: "lab", seats: 24, equipment: "24 postes", archived: false },
];

export const initialSlots: Slot[] = [
  { id: "LUN-08", label: "Lundi matin", weekday: 1, start: "08:00", end: "10:00", archived: false },
  { id: "LUN-10", label: "Lundi fin de matinée", weekday: 1, start: "10:00", end: "12:00", archived: false },
  { id: "JEU-13", label: "Jeudi après-midi", weekday: 4, start: "13:00", end: "15:00", archived: false },
];

const initialOccurrence: Occurrence = {
  id: "SEA-0001", date: "2026-09-07", start: "08:00", end: "10:00", status: "scheduled",
  offerId: "COURS-0001", subject: "Algorithmique et programmation", activityId: "ACT-1", activity: "CM · Algorithmique",
  teacherId: "ENS-0001", teacherName: "Marc Laurent", roomId: "AMP-A", roomLabel: "Amphi A",
  targets: [{ cohortId: cohortId(initialAcademicYear, "sciences", 1, "A"), waveId: "main", groupId: "", label: "Classe A · Vague 1 – Septembre" }],
};

export const initialPlans: SchedulePlan[] = [{
  yearId: initialAcademicYear, status: "draft", occurrences: [initialOccurrence],
  versions: [{ number: 1, publishedAt: "2026-09-01T08:00:00Z", actorId: "ADM-001", occurrences: [initialOccurrence] }],
}];
