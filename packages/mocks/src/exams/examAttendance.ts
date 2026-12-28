import type { AttendanceActor, PublishedOccurrence } from "../attendance/attendanceModels";
import { mockAttendance } from "../attendance/mockAttendance";
import { activeCandidates } from "./examModels";
import type { ExamPaper } from "./examModels";
import { mockExams } from "./mockExams";

export function examAttendanceSource(paper: ExamPaper): PublishedOccurrence {
  return { yearId: paper.yearId, version: paper.version, occurrence: {
    id: "EPREUVE-" + paper.id, offerId: paper.offerId, subject: paper.label, activityId: paper.id, activity: "Examen",
    teacherId: "", teacherName: [...new Set(paper.rooms.flatMap(({ proctors }) => proctors.map(({ name }) => name)))].join(", "),
    roomId: "", roomLabel: paper.rooms.map(({ label }) => label).join(", "),
    targets: paper.targets, date: paper.date, start: paper.start, end: paper.end, status: "scheduled",
  } };
}

export function examAttendance(paperId: string) {
  return mockAttendance.list().sheets.find(({ examPaperId }) => examPaperId === paperId);
}

export function openExamRoll(paperId: string, revision: number, actor: AttendanceActor) {
  const { paper, session } = mockExams.paperDetails(paperId);
  if (paper.revision !== revision || paper.status !== "published" || session.status !== "running") {
    throw new Error("L’appel exige une épreuve publiée dans une session en cours.");
  }
  return mockAttendance.openExam(examAttendanceSource(paper), activeCandidates(paper), actor, paper.id);
}
