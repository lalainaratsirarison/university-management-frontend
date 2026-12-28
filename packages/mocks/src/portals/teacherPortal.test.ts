import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { initialRoles } from "../roles/fixtures";
import { teacherAttendance, teacherEvaluations, teacherGrades, teacherRights, teacherSessions } from "./teacherPortal";
import { addOtherTeacher, publish, useMemoryStorage } from "./testData";

const saved = useMemoryStorage();
const actor = { id: "ADM-001", roles: [] };
const attendance = () => teacherAttendance("ENS-0001", "ADM-008");
const grades = () => teacherGrades("ENS-0001", "ADM-008");

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 8, 7, 9) });
  addOtherTeacher();
});
afterEach(() => { vi.useRealTimers(); });

function refuses(action: () => unknown, message: string) {
  const before = JSON.stringify([...saved]);
  expect(action).toThrow(message);
  expect(JSON.stringify([...saved])).toBe(before);
}

function withoutRights() {
  localStorage.setItem("inedit.admin.demo.roles.v5", JSON.stringify(initialRoles.map((role) =>
    role.code === "ENSEIGNANT" ? { ...role, permissions: [] } : role)));
}

it("liste seulement les séances et les évaluations de l’enseignant", () => {
  expect(teacherSessions("ENS-0001").map(({ occurrence }) => occurrence.id)).toEqual(["SEA-0001"]);
  expect(teacherSessions("ENS-0002").map(({ occurrence }) => occurrence.id)).toEqual(["SEA-0002"]);
  expect(teacherEvaluations("ENS-0001").map(({ id }) => id)).toEqual(["EVAL-0001"]);
});

it("garde comme annulée une séance retirée du planning après l’appel", () => {
  attendance().open("SEA-0001", actor);
  publish((entries) => entries.filter(({ id }) => id !== "SEA-0001"));
  expect(teacherSessions("ENS-0001").map(({ occurrence }) => [occurrence.id, occurrence.status])).toEqual([["SEA-0001", "cancelled"]]);
});

it("refuse la séance d’un autre enseignant et les actions de l’administration", () => {
  refuses(() => attendance().open("SEA-0002", actor), "Cette séance est introuvable.");
  attendance().open("SEA-0001", actor);
  for (const action of ["cancel", "validate"] as const) {
    refuses(() => attendance().transition("SEA-0001", action, actor, "Motif"), "Cette action est réservée à l’administration.");
  }
  refuses(() => attendance().correct("SEA-0001", { studentId: "ETU-2602121", status: "absent", minutes: 0 }, "Motif", actor),
    "Cette action est réservée à l’administration.");
});

it("ouvre l’appel à partir du jour de la séance, au nom de l’enseignant", () => {
  vi.setSystemTime(new Date(2026, 8, 6, 23, 59));
  refuses(() => attendance().open("SEA-0001", actor), "L’appel s’ouvre le jour de la séance.");
  vi.setSystemTime(new Date(2026, 8, 7, 0, 1));
  expect(attendance().open("SEA-0001", actor).sheets[0].events[0].actor.id).toBe("ADM-008");
});

it("refuse la saisie si le rôle a perdu ses droits", () => {
  withoutRights();
  expect(teacherRights("ADM-008")).toEqual({ attendance: false, grades: false });
  refuses(() => attendance().open("SEA-0001", actor), "Votre rôle ne permet pas de faire l’appel.");
  refuses(() => grades().transition("EVAL-0001", 1, "entry", ""), "Votre rôle ne permet pas de saisir les notes.");
});

it("limite la notation à la saisie et à la soumission de ses évaluations", () => {
  refuses(() => grades().transition("EVAL-0002", 1, "entry", ""), "Cette évaluation est introuvable.");
  refuses(() => grades().transition("EVAL-0001", 1, "cancelled", "", "Motif"), "Cette action est réservée à l’administration.");
  const open = grades().transition("EVAL-0001", 1, "entry", "");
  const filled = grades().saveGrades(open.id, open.revision, open.rows.map(({ studentId }) => ({ studentId, status: "scored", rawScore: 12, comment: "" })), "");
  const review = grades().transition(filled.id, filled.revision, "review", "");
  expect(review.status).toBe("review");
  expect(review.history[0].actorId).toBe("ADM-008");
  refuses(() => grades().transition(review.id, review.revision, "validated", ""), "Cette action est réservée à l’administration.");
  refuses(() => grades().transition(review.id, review.revision, "entry", "", "Motif"), "Cette action est réservée à l’administration.");
  refuses(() => grades().correct(review.id, review.revision, review.rows[0], "Motif", ""), "Cette action est réservée à l’administration.");
});
