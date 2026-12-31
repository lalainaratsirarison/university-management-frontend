import { beforeEach, describe, expect, it } from "vitest";
import { initialFinance } from "../finance/financeFixtures";
import type { DocumentRecord } from "../documents/documentModels";
import { searchAdmin, searchTeacher, type AdminSearchRights } from "./search";
import { addOtherTeacher, publish, useMemoryStorage } from "./testData";

const saved = useMemoryStorage();
const everything: AdminSearchRights = { students: true, teachers: true, finance: true, documents: { read: true, confidential: true } };
const nothing: AdminSearchRights = { students: false, teachers: false, finance: false, documents: { read: false, confidential: false } };
const labels = (query: string, rights = everything) => searchAdmin(query, rights).map(({ label }) => label);

function invoice() {
  saved.set("inedit.admin.demo.finance.v1", JSON.stringify({ ...initialFinance(), invoices: [{ id: "FAC-1", revision: 1, number: "FAC-2026-0014",
    studentId: "ETU-2602121", studentName: "Mialy Rajaona", year: "2026-2027", currency: "MGA", dueDate: "2027-01-10", createdBy: "ADM-001",
    status: "issued", lines: [] }] }));
}
function documents() {
  const record = { id: "DOC-1", revision: 1, reference: "DOC-2026-0001", title: "Relevé de notes", description: "", typeId: "T", typeName: "Relevé",
    category: "academic", confidential: false, official: false, links: [], versions: [], history: [] } as unknown as DocumentRecord;
  saved.set("inedit.admin.demo.documents.v1", JSON.stringify({ documents: [record, { ...record, id: "DOC-2", title: "Certificat médical", confidential: true }],
    types: [], templates: [], nextNumber: 3 }));
}

describe("recherche de l’administration", () => {
  it("trouve un étudiant par nom, sans tenir compte de la casse ni des accents, et par matricule", () => {
    for (const query of ["rajaona", "RAJAONA", "ETU-2602121"]) {
      expect(searchAdmin(query, everything)[0]).toMatchObject({ group: "Étudiants", label: "Mialy Rajaona", to: "/etudiants/ETU-2602121" });
    }
    expect(labels("lea moreau")).toContain("Léa Moreau");
    expect(labels("moreau lea")).toContain("Léa Moreau");
  });

  it("ouvre la fiche d’un enseignant", () => {
    expect(searchAdmin("marc laurent", everything)).toContainEqual(expect.objectContaining({ group: "Enseignants", to: "/enseignants/ENS-0001" }));
  });

  it("cherche les factures seulement avec le droit de lecture", () => {
    invoice();
    expect(searchAdmin("0014", everything)).toEqual([expect.objectContaining({ group: "Factures et paiements", label: "FAC-2026-0014", to: "/finance/factures/FAC-1" })]);
    expect(searchAdmin("0014", { ...everything, finance: false })).toEqual([]);
  });

  it("masque un document confidentiel sans le droit", () => {
    documents();
    expect(labels("certificat")).toEqual(["Certificat médical"]);
    expect(labels("certificat", { ...everything, documents: { read: true, confidential: false } })).toEqual([]);
  });

  it("ne renvoie rien sans droit, ni pour une recherche d’un seul caractère", () => {
    expect(labels("marc", nothing)).toEqual([]);
    expect(labels("m")).toEqual([]);
  });

  it("limite chaque groupe à cinq résultats", () => {
    expect(searchAdmin("etu", everything).filter(({ group }) => group === "Étudiants")).toHaveLength(5);
  });
});

describe("recherche de l’enseignant", () => {
  beforeEach(() => { addOtherTeacher(); });

  it("trouve ses évaluations et ses séances, pas celles d’un collègue", () => {
    expect(searchTeacher("algorithmique", "ENS-0001").map(({ to }) => to))
      .toEqual(expect.arrayContaining(["/evaluations/EVAL-0001/notes", "/presences/seances/SEA-0001"]));
    expect(searchTeacher("numerique", "ENS-0001")).toEqual([]);
  });

  it("trouve seulement les étudiants de ses séances", () => {
    expect(searchTeacher("rajaona", "ENS-0001")).toEqual([expect.objectContaining({ group: "Étudiants", label: "Mialy Rajaona", to: "/presences/seances/SEA-0001" })]);
    expect(searchTeacher("camille", "ENS-0001")).toEqual([]);
    expect(searchTeacher("rajaona", "ENS-0003")).toEqual([]);
  });
});

describe("dates proposées à l’enseignant", () => {
  const days = (query: string) => searchTeacher(query, "ENS-0001", "2026-09-16").map(({ detail }) => detail);
  beforeEach(() => {
    publish((entries) => ["2026-09-07", "2026-09-14", "2026-09-21", "2026-10-05", "2026-11-09", "2026-11-16"].map((date, index) =>
      ({ ...entries[0], id: "SEA-010" + index, date })));
  });

  it("ouvre le dernier appel déjà possible d’un étudiant", () => { expect(days("rajaona")[0]).toContain("14 sept. 2026"); });

  it("ouvre la prochaine séance si aucune n’a encore eu lieu", () => {
    expect(searchTeacher("rajaona", "ENS-0001", "2026-09-01")[0].detail).toContain("7 sept. 2026");
  });

  it("propose les séances les plus proches du jour", () => {
    const found = searchTeacher("programmation", "ENS-0001", "2026-09-16").filter(({ group }) => group === "Séances");
    expect(found.map(({ id }) => id)).toEqual(["SEA-0101", "SEA-0102", "SEA-0100", "SEA-0103", "SEA-0104"]);
  });
});

it("trouve une facture par matricule, sans le droit sur les dossiers étudiants", () => {
  invoice();
  expect(searchAdmin("ETU-2602121", { ...nothing, finance: true })).toEqual([expect.objectContaining({ to: "/finance/factures/FAC-1" })]);
});
