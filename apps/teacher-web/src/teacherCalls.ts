import type { AttendanceSheet, PublishedOccurrence, SheetStatus } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { teacherSessions } from "@university/mocks/portals/teacherPortal";

export interface TeacherCall extends PublishedOccurrence {
  sheet?: AttendanceSheet;
  status: SheetStatus;
  /** Faux si le dernier planning a annulé la séance : son appel ne peut plus être modifié. */
  maintained: boolean;
}

/** Séances de l’enseignant, par date, avec l’état de leur appel. */
export function teacherCalls(teacherId: string): TeacherCall[] {
  const sheets = new Map(mockAttendance.list().sheets.filter(({ examPaperId }) => !examPaperId)
    .map((sheet) => [sheet.occurrence.id, sheet]));
  return teacherSessions(teacherId).map((session) => {
    const sheet = sheets.get(session.occurrence.id);
    const maintained = session.occurrence.status !== "cancelled";
    return { ...session, sheet, maintained, status: sheet?.status ?? (maintained ? "planned" : "cancelled") };
  });
}

export const isLive = ({ status, maintained }: TeacherCall) => maintained && (status === "open" || status === "inProgress");
