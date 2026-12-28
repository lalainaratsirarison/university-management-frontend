import { mockAccounts } from "../accounts/mockAccounts";
import type { AbsenceProof, AttendanceStatus, AttendanceThresholds } from "../attendance/attendanceModels";
import { attendanceMetrics, mockAttendance, occurrenceRoster, publishedOccurrences } from "../attendance/mockAttendance";
import type { Occurrence } from "../scheduling/scheduleModels";
import type { Attendance } from "../students/models";

export interface StudentAbsence {
  occurrence: Occurrence;
  status: AttendanceStatus;
  minutes: number;
  /** L’appel est clôturé, mais pas encore validé par l’administration. */
  provisional: boolean;
  exam: boolean;
  proofs: AbsenceProof[];
}

/** Séances publiées dont le public inclut l’étudiant. */
export function studentSessions(studentId: string): Occurrence[] {
  return publishedOccurrences().filter((entry) => occurrenceRoster(entry).some((row) => row.studentId === studentId))
    .map(({ occurrence }) => occurrence)
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

export function studentAttendance(studentId: string, yearId: string): {
  stats: Attendance | null; late: number; thresholds: AttendanceThresholds; entries: StudentAbsence[];
} {
  const data = mockAttendance.list();
  const entries = data.sheets.flatMap((sheet): StudentAbsence[] => {
    const row = sheet.rows.find((entry) => entry.studentId === studentId);
    if (!row || sheet.yearId !== yearId || (sheet.status !== "closed" && sheet.status !== "validated")) return [];
    if (row.status === "present" || row.status === "pending") return [];
    return [{ occurrence: sheet.occurrence, status: row.status, minutes: row.minutes, provisional: sheet.status === "closed",
      exam: Boolean(sheet.examPaperId),
      proofs: data.proofs.filter((proof) => proof.studentId === studentId && proof.occurrenceId === sheet.occurrence.id) }];
  }).sort((a, b) => (b.occurrence.date + b.occurrence.start).localeCompare(a.occurrence.date + a.occurrence.start));
  return {
    stats: attendanceMetrics(data, yearId).get(studentId) ?? null,
    late: entries.filter(({ status, provisional, exam }) => status === "late" && !provisional && !exam).length,
    thresholds: data.thresholds, entries,
  };
}

/** Tous les justificatifs de l’étudiant, même si l’absence a depuis été corrigée ou l’appel annulé. */
export function studentProofs(studentId: string): { proof: AbsenceProof; occurrence?: Occurrence }[] {
  const { proofs, sheets } = mockAttendance.list();
  return proofs.filter((proof) => proof.studentId === studentId).map((proof) => ({
    proof, occurrence: sheets.find(({ occurrence }) => occurrence.id === proof.occurrenceId)?.occurrence,
  }));
}

/** Dépose un justificatif pour une absence de l’étudiant ; le contrôle de l’absence est fait par les présences. */
export function submitStudentProof(studentId: string, accountId: string,
  input: Pick<AbsenceProof, "occurrenceId" | "type" | "reason" | "attachment">) {
  const roles = mockAccounts.list().find(({ id }) => id === accountId)?.roles ?? [];
  mockAttendance.submitProof({ occurrenceId: input.occurrenceId, type: input.type, reason: input.reason,
    attachment: input.attachment, studentId }, { id: accountId, roles: [...roles] });
}
