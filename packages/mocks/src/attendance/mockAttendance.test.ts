import { beforeEach, expect, it, vi } from "vitest";
import { mockAttendance } from "./mockAttendance";

const actor = { id: "ADM-001", roles: ["ADMINISTRATEUR"] };
const saved = new Map<string, string>();

beforeEach(() => {
  saved.clear();
  sessionStorage.clear();
  vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
  vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
  vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
});

it("refuse un enregistrement fondé sur une feuille périmée", () => {
  mockAttendance.open("SEA-0001", actor);
  const [sheet] = mockAttendance.list().sheets;
  const marks = sheet.rows.map((row) => ({ ...row, status: "present" as const }));
  mockAttendance.saveMarks("SEA-0001", marks, actor, sheet.revision ?? 0);
  expect(() => mockAttendance.saveMarks("SEA-0001", marks.map((row) => ({ ...row, status: "absent" as const })), actor, sheet.revision ?? 0))
    .toThrow("Cette feuille a été modifiée.");
  expect(mockAttendance.list().sheets[0].rows.every(({ status }) => status === "present")).toBe(true);
});
