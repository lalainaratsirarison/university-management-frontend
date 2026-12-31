import { beforeEach, expect, it } from "vitest";
import { mockAttendance } from "../attendance/mockAttendance";
import type { DocumentRecord } from "../documents/documentModels";
import { mockEvaluations } from "../evaluations/mockEvaluations";
import { initialFinance } from "../finance/financeFixtures";
import { adminTasks, type AdminTaskRights } from "./adminHome";
import { useMemoryStorage } from "./testData";

const saved = useMemoryStorage();
const nothing: AdminTaskRights = { proofs: false, enrollments: false, validateGrades: false, publishGrades: false, payments: false,
  documents: false, documentAccess: { read: true, confidential: true } };
const actor = { id: "ADM-001", roles: ["ADMIN"] };
const now = () => new Date();
const only = (right: Partial<AdminTaskRights>, at = now()) => adminTasks({ ...nothing, ...right }, at);

function absence() {
  const [sheet] = mockAttendance.open("SEA-0001", actor).sheets;
  mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => ({ ...row, status: "absent" as const })), actor, sheet.revision ?? 0);
  mockAttendance.transition("SEA-0001", "close", actor);
  mockAttendance.submitProof({ occurrenceId: "SEA-0001", studentId: "ETU-2602121", type: "medical", reason: "Grippe" }, actor);
}
function evaluation(status: "review" | "validated") {
  const [first] = mockEvaluations.list();
  saved.set("inedit.admin.demo.evaluations.v1", JSON.stringify([{ ...first, status }]));
}
beforeEach(() => { saved.clear(); });

it("compte les inscriptions en attente de l’année active", () => {
  expect(only({ enrollments: true })).toEqual([expect.objectContaining({ id: "enrollments", count: 3, to: "/etudiants?inscription=pending", late: false })]);
});

it("signale un justificatif en retard après trois jours", () => {
  absence();
  const later = (days: number) => new Date(Date.now() + days * 86_400_000);
  expect(only({ proofs: true })).toEqual([expect.objectContaining({ id: "proofs", count: 1, late: false, to: "/presences/justificatifs" })]);
  expect(only({ proofs: true }, later(3))[0].late).toBe(false);
  expect(only({ proofs: true }, later(4))[0]).toMatchObject({ late: true, detail: "Le plus ancien attend depuis 4 jours" });
});

it("place les retards en premier", () => {
  absence();
  expect(only({ proofs: true, enrollments: true }, new Date(Date.now() + 5 * 86_400_000)).map(({ id }) => id)).toEqual(["proofs", "enrollments"]);
});

it("sépare la validation et la publication des notes selon les droits", () => {
  evaluation("review");
  expect(only({ validateGrades: true })).toEqual([expect.objectContaining({ id: "review", count: 1, to: "/evaluations?statut=review" })]);
  expect(only({ publishGrades: true })).toEqual([]);
  evaluation("validated");
  expect(only({ publishGrades: true })).toEqual([expect.objectContaining({ id: "publish", count: 1, to: "/evaluations?statut=validated" })]);
  expect(only({ validateGrades: true })).toEqual([]);
});

it("compte les documents à vérifier que la personne peut lire", () => {
  const record = { id: "D1", title: "Relevé", confidential: false, links: [], versions: [{ status: "pending" }], history: [] } as unknown as DocumentRecord;
  saved.set("inedit.admin.demo.documents.v1", JSON.stringify({ documents: [record, { ...record, id: "D2", confidential: true }], types: [], templates: [], nextNumber: 3 }));
  expect(only({ documents: true })[0].count).toBe(2);
  expect(only({ documents: true, documentAccess: { read: true, confidential: false } })[0].count).toBe(1);
});

it("compte les paiements à vérifier", () => {
  saved.set("inedit.admin.demo.finance.v1", JSON.stringify({ ...initialFinance(), payments: [{ id: "P1", status: "pending", studentName: "Mialy Rajaona" }, { id: "P2", status: "validated" }] }));
  expect(only({ payments: true })).toEqual([expect.objectContaining({ id: "payments", count: 1, to: "/finance/paiements" })]);
});

it("ne propose rien sans droit", () => {
  absence(); evaluation("review");
  expect(only({})).toEqual([]);
});

it("compte aussi les documents générés, que la file de vérification présente", () => {
  const record = { id: "D1", title: "Certificat", confidential: false, links: [], versions: [{ status: "generated" }], history: [] } as unknown as DocumentRecord;
  const store = (documents: DocumentRecord[]) => saved.set("inedit.admin.demo.documents.v1", JSON.stringify({ documents, types: [], templates: [], nextNumber: 3 }));
  store([record, { ...record, id: "D2", archived: { at: "2026-09-01T08:00:00Z", actorId: "ADM-001", reason: "Doublon" } }]);
  expect(only({ documents: true })).toEqual([expect.objectContaining({ id: "documents", count: 1 })]);
});
