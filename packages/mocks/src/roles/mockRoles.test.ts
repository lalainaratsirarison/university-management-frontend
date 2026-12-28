import { beforeEach, expect, it, vi } from "vitest";
import { initialRoles } from "./fixtures";
import { mockRoles } from "./mockRoles";

const saved = new Map<string, string>();

beforeEach(() => {
  saved.clear();
  sessionStorage.clear();
  vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
  vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
  vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
});

const teacherRights = () => mockRoles.list().find(({ code }) => code === "ENSEIGNANT")?.permissions;

it("ajoute le droit de faire l’appel aux rôles déjà enregistrés", () => {
  const old = initialRoles.map((role) => role.code === "ENSEIGNANT" ? { ...role, permissions: ["grade.update", "schedule.read"] } : role);
  localStorage.setItem("inedit.admin.demo.roles.v4", JSON.stringify(old));
  expect(teacherRights()).toContain("attendance.record");
});

it("respecte ensuite le retrait de ce droit", () => {
  const roles = initialRoles.map((role) => role.code === "ENSEIGNANT" ? { ...role, permissions: ["grade.update"] } : role);
  localStorage.setItem("inedit.admin.demo.roles.v5", JSON.stringify(roles));
  expect(teacherRights()).not.toContain("attendance.record");
});

it.each(["v1", "v2", "v3", "v4", "v5"])("revient aux rôles de départ après une réinitialisation depuis %s", (version) => {
  const custom = initialRoles.map((role) => role.code === "ENSEIGNANT" ? { ...role, label: "Rôle modifié" } : role);
  localStorage.setItem("inedit.admin.demo.roles." + version, JSON.stringify(custom));
  mockRoles.reset();
  expect(mockRoles.list()).toEqual(initialRoles);
});
