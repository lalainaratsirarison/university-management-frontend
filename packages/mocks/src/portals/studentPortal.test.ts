import { expect, it } from "vitest";
import { mockAttendance } from "../attendance/mockAttendance";
import { studentAttendance, studentSessions, submitStudentProof } from "./studentPortal";
import { useMemoryStorage } from "./testData";

useMemoryStorage();
const actor = { id: "ADM-008", roles: ["ENSEIGNANT"] };
const mialy = "ETU-2602121";
const year = "2026–2027";
const proof = { occurrenceId: "SEA-0001", type: "medical" as const, reason: "Certificat médical" };

function closeCall() {
  const [sheet] = mockAttendance.open("SEA-0001", actor).sheets;
  mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => row.studentId === mialy
    ? { ...row, status: "absent" as const } : { ...row, status: "late" as const, minutes: 12 }), actor, sheet.revision ?? 0);
  expect(studentAttendance(mialy, year).entries).toEqual([]);
  mockAttendance.transition("SEA-0001", "close", actor);
}

it("ne montre que les séances du public de l’étudiant", () => {
  expect(studentSessions(mialy).map(({ id }) => id)).toEqual(["SEA-0001"]);
  expect(studentSessions("ETU-2401842")).toEqual([]);
});

it("présente l’absence dès la clôture, et le taux après validation", () => {
  closeCall();
  let result = studentAttendance(mialy, year);
  expect(result.entries.map(({ status, provisional }) => [status, provisional])).toEqual([["absent", true]]);
  expect(result.stats).toBeNull();
  expect(JSON.stringify(result)).not.toContain("Tiana");
  mockAttendance.transition("SEA-0001", "validate", actor);
  result = studentAttendance(mialy, year);
  expect(result.entries[0].provisional).toBe(false);
  expect(result.stats).toEqual({ classes: 1, justified: 0, unjustified: 1 });
  expect(studentAttendance("ETU-2602122", year).late).toBe(1);
});

it("dépose un justificatif pour ses seules absences", () => {
  closeCall();
  expect(() => submitStudentProof("ETU-2602122", "ETU-000", proof)).toThrow("Choisissez une absence");
  submitStudentProof(mialy, "ETU-000", proof);
  expect(studentAttendance(mialy, year).entries[0].proofs.map(({ status }) => status)).toEqual(["pending"]);
  expect(studentAttendance("ETU-2602122", year).entries[0].proofs).toEqual([]);
});
