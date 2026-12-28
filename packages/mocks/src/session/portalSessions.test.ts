import { beforeEach, describe, expect, it, vi } from "vitest";
import { initialAccounts, studentAccountId } from "../accounts/fixtures";
import { demoPassword } from "./demoSession";
import { studentForAccount, studentSession, teacherForAccount, teacherSession } from "./portalSessions";

const saved = new Map<string, string>();
const student = "mialy.rajaona@etu.example.test";
const teacher = "marc.laurent@example.test";

beforeEach(() => {
  saved.clear();
  sessionStorage.clear();
  vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
  vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
  vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
});

describe("sessions de démonstration des portails", () => {
  it("ouvre la session étudiante et retrouve la fiche liée", async () => {
    const session = await studentSession.signIn(student, demoPassword);
    expect(studentSession.read()).toEqual(session);
    expect(studentForAccount(session.accountId)?.id).toBe("ETU-2602121");
  });

  it("relie le compte enseignant à sa fiche", async () => {
    const session = await teacherSession.signIn(teacher, demoPassword);
    expect(teacherForAccount(session.accountId)?.id).toBe("ENS-0001");
  });

  it("refuse un compte étudiant sur le portail enseignant, et inversement", async () => {
    await expect(teacherSession.signIn(student, demoPassword)).rejects.toThrow("Identifiants de démonstration incorrects.");
    await expect(studentSession.signIn(teacher, demoPassword)).rejects.toThrow("Identifiants de démonstration incorrects.");
  });

  it("garde les sessions des portails indépendantes", async () => {
    const kept = await teacherSession.signIn(teacher, demoPassword);
    studentSession.signOut(await studentSession.signIn(student, demoPassword));
    expect(studentSession.read()).toBeNull();
    expect(teacherSession.read()).toEqual(kept);
  });

  it("ajoute le compte étudiant aux comptes déjà enregistrés", async () => {
    localStorage.setItem("inedit.admin.demo.accounts.v1", JSON.stringify(initialAccounts.filter(({ id }) => id !== studentAccountId)));
    await expect(studentSession.signIn(student, demoPassword)).resolves.toMatchObject({ accountId: studentAccountId });
  });

  it("ignore une session illisible", () => {
    sessionStorage.setItem("inedit.demo.student-session.v1", "{abîmé");
    expect(studentSession.read()).toBeNull();
  });
});
