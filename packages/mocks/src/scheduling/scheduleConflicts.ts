import { assignmentOccupancy } from "../academic-structure/assignmentCapacity";
import { mockAcademicStructure } from "../academic-structure/mockAcademicStructure";
import { mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockStudents } from "../students/mockStudents";
import { scopesOverlap } from "../teaching/mockOffers";
import { mockTeachers } from "../teachers/mockTeachers";
import { dayOfWeek, timeOverlap, type Occurrence, type Room, type RoomClosure, type ScheduleIssue } from "./scheduleModels";

export function scheduleIssues(entries: readonly Occurrence[], rooms: readonly Room[], closures: readonly RoomClosure[], yearId: string) {
  const active = entries.filter((entry) => entry.status !== "cancelled");
  const teachers = mockTeachers.list().teachers;
  const students = mockStudents.list();
  const structure = mockAcademicStructure.list();
  const holidays = mockAcademicYears.list().find(({ id }) => id === yearId)?.entries.filter(({ kind }) => kind === "holiday") ?? [];
  const issues: ScheduleIssue[] = [];
  for (const [index, entry] of active.entries()) {
    const add = (severity: ScheduleIssue["severity"], message: string) => issues.push({ severity, message, occurrenceId: entry.id });
    const room = rooms.find(({ id }) => id === entry.roomId);
    const teacher = teachers.find(({ id }) => id === entry.teacherId);
    if (!room || room.archived) add("error", "Salle indisponible · " + entry.roomLabel);
    if (!teacher || teacher.status !== "active") add("error", "Enseignant indisponible · " + entry.teacherName);
    const closure = closures.find((item) => item.roomId === entry.roomId && item.date === entry.date && timeOverlap(item, entry));
    if (closure) add("error", "Salle fermée · " + closure.reason);
    if (holidays.some(({ start, end }) => start <= entry.date && entry.date <= end)) add("error", "Jour de congé au calendrier académique.");
    if (teacher?.availability.length && !teacher.availability.some((item) =>
      (item.weekday + 1) % 7 === dayOfWeek(entry.date) && item.start <= entry.start && entry.end <= item.end)) {
      add("warning", "Créneau hors des préférences de " + teacher.firstName + " " + teacher.lastName + ".");
    }
    let size = 0;
    for (const target of entry.targets) {
      const cohort = structure.cohorts.find(({ id }) => id === target.cohortId);
      const wave = target.waveId ? cohort?.waves.find(({ id }) => id === target.waveId) : undefined;
      const group = wave?.groups.find(({ id }) => id === target.groupId);
      if (!cohort || cohort.status === "archived" || cohort.status === "closed" || (target.waveId && (!wave || wave.archived))
        || (target.groupId && (!group || group.archived))) {
        add("error", "Public indisponible · " + target.label);
        continue;
      }
      size += assignmentOccupancy(students, cohort, wave, group);
    }
    if (room && size > room.seats) add("error", "Capacité insuffisante · " + size + " étudiants pour " + room.seats + " places.");
    else if (room && size > 0 && size >= room.seats * 0.9) add("warning", "Salle presque pleine · " + size + " / " + room.seats + " places.");
    for (const other of active.slice(0, index)) {
      if (other.date !== entry.date || !timeOverlap(other, entry)) continue;
      if (other.roomId === entry.roomId) add("error", "Salle déjà occupée · " + other.subject + " (" + other.start + "–" + other.end + ")");
      if (other.teacherId === entry.teacherId) add("error", "Enseignant déjà occupé · " + other.subject);
      if (other.targets.some((target) => entry.targets.some((item) => scopesOverlap(target, item)))) add("error", "Public déjà occupé · " + other.subject);
    }
  }
  return issues;
}
