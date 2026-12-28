import { academicDate, activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import type { AbsenceProof } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import type { StudentAbsence } from "@university/mocks/portals/studentPortal";
import type { Occurrence } from "@university/mocks/scheduling/scheduleModels";
import type { Student } from "@university/mocks/students/models";

/** Année active si l’étudiant y est inscrit, sinon son inscription la plus récente. */
export function studentYear({ enrollments }: Student) {
  const active = activeAcademicYear();
  return enrollments.find(({ year }) => year === active)?.year ?? enrollments[0]?.year ?? active ?? "";
}

/** Une absence reste à justifier tant qu’aucun justificatif n’est en attente ou accepté. */
export function canJustify({ status, proofs }: StudentAbsence) {
  return status === "absent" && proofs.every((proof) => proof.status === "rejected");
}

/** Tous les justificatifs de l’étudiant, même si l’absence a depuis été corrigée ou l’appel annulé. */
export function studentProofs(studentId: string): { proof: AbsenceProof; occurrence?: Occurrence }[] {
  const { proofs, sheets } = mockAttendance.list();
  return proofs.filter((proof) => proof.studentId === studentId).map((proof) => ({
    proof, occurrence: sheets.find(({ occurrence }) => occurrence.id === proof.occurrenceId)?.occurrence,
  }));
}

export const sessionLabel = ({ subject, date, start }: Occurrence) => subject + " · " + academicDate(date) + " · " + start;
export const plural = (count: number, word: string) => count + " " + word + (count > 1 ? "s" : "");
