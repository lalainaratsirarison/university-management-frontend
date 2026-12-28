import { targetRoster } from "../academic-structure/assignmentCapacity";
import { mockAcademicStructure } from "../academic-structure/mockAcademicStructure";
import { mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockSchedule } from "../scheduling/mockSchedule";
import { dayOfWeek, timeOverlap } from "../scheduling/scheduleModels";
import { mockStudents } from "../students/mockStudents";
import { mockTeachers } from "../teachers/mockTeachers";
import { activeCandidates, type ExamData, type ExamPaper } from "./examModels";

export function examIssues(paper: ExamPaper, data: ExamData) {
  const schedule = mockSchedule.list();
  const teachers = mockTeachers.list().teachers;
  const structure = mockAcademicStructure.list();
  const students = mockStudents.list();
  const active = activeCandidates(paper);
  const candidateIds = new Set(active.map(({ studentId }) => studentId));
  const roomIds = new Set(paper.rooms.map(({ roomId }) => roomId));
  const proctorIds = new Set(paper.rooms.flatMap(({ proctors }) => proctors.map(({ id }) => id)));
  const errors = new Set<string>();
  const warnings = new Set<string>();
  const calendar = mockAcademicYears.list().find(({ id }) => id === paper.yearId);
  if (calendar?.entries.some(({ kind, start, end }) => kind === "holiday" && start <= paper.date && paper.date <= end)) {
    errors.add("Ce jour est férié dans le calendrier universitaire.");
  }
  if (!paper.rosterValidated || !active.length) errors.add("Validez une liste de candidats non vide.");
  if (!paper.rooms.length) errors.add("Affectez au moins une salle.");
  if (active.some(({ roomId, seat }) => !roomIds.has(roomId) || !seat)) errors.add("Placez chaque candidat dans une salle.");
  for (const room of paper.rooms) {
    const resource = schedule.rooms.find(({ id, archived }) => id === room.roomId && !archived);
    const seats = active.filter(({ roomId }) => roomId === room.roomId).map(({ seat }) => seat);
    if (!resource) errors.add("Salle indisponible · " + room.label);
    else if (seats.some((seat) => seat === null || seat > Math.min(room.seats, resource.seats)) || new Set(seats).size !== seats.length) {
      errors.add("Capacité ou places à vérifier · " + room.label);
    }
    if (schedule.closures.some((closure) => closure.roomId === room.roomId && closure.date === paper.date && timeOverlap(closure, paper))) {
      errors.add("Salle fermée · " + room.label);
    }
    if (!room.proctors.length) errors.add("Affectez un surveillant · " + room.label);
    for (const proctor of room.proctors) {
      const teacher = teachers.find(({ id, status }) => id === proctor.id && status === "active");
      if (!teacher) errors.add("Surveillant indisponible · " + proctor.name);
      else if (teacher.availability.length && !teacher.availability.some(({ weekday, start, end }) =>
        (weekday + 1) % 7 === dayOfWeek(paper.date) && start <= paper.start && paper.end <= end)) {
        warnings.add("Créneau hors des préférences · " + proctor.name);
      }
    }
  }
  for (const other of data.papers) {
    if (other.id === paper.id || (other.status !== "ready" && other.status !== "published") || other.date !== paper.date || !timeOverlap(other, paper)) continue;
    if (other.rooms.some(({ roomId }) => roomIds.has(roomId))) errors.add("Salle déjà réservée · " + other.label);
    if (other.rooms.some(({ proctors }) => proctors.some(({ id }) => proctorIds.has(id)))) errors.add("Surveillant déjà affecté · " + other.label);
    if (activeCandidates(other).some(({ studentId }) => candidateIds.has(studentId))) errors.add("Candidats déjà attendus · " + other.label);
  }
  for (const plan of schedule.plans) {
    for (const occurrence of plan.versions[0]?.occurrences ?? []) {
      if (occurrence.status === "cancelled" || occurrence.date !== paper.date || !timeOverlap(occurrence, paper)) continue;
      if (roomIds.has(occurrence.roomId)) errors.add("Salle déjà occupée par un cours · " + occurrence.subject);
      if (proctorIds.has(occurrence.teacherId)) errors.add("Surveillant en cours · " + occurrence.teacherName);
      if (targetRoster(structure, students, occurrence.targets).some(({ studentId }) => candidateIds.has(studentId))) {
        errors.add("Candidats en cours · " + occurrence.subject);
      }
    }
  }
  return { errors: [...errors], warnings: [...warnings] };
}
