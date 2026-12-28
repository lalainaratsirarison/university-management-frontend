import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, beforeEach, expect, it, vi } from "vitest";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import App from "./App";

configure({ asyncUtilTimeout: 12000 });

const actor = { id: "ADM-008", roles: ["ENSEIGNANT"] };
const saved = new Map<string, string>();

beforeAll(async () => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.open = true; } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.open = false; } },
  });
  // Écrans chargés à la demande : leur première compilation ne doit pas compter dans l’attente des tests.
  await Promise.all([import("./pages/attendance/AttendanceSheetPage"), import("./pages/evaluations/EvaluationGradesPage")]);
}, 60000);

beforeEach(() => {
  saved.clear();
  sessionStorage.clear();
  vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
  vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
  vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
});

async function open(path: string) {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <MemoryRouter initialEntries={[path]}><App /></MemoryRouter>
  </QueryClientProvider>);
  fireEvent.click(await screen.findByRole("button", { name: "Administration" }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
}

function otherPortal(change: () => void) {
  act(() => { change(); window.dispatchEvent(new StorageEvent("storage")); });
}

function markAllPresent() {
  const [sheet] = mockAttendance.list().sheets;
  mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => ({ ...row, status: "present" as const })), actor, sheet.revision ?? 0);
}

it("affiche les présences enregistrées dans un autre portail", async () => {
  mockAttendance.open("SEA-0001", actor);
  await open("/presences/seances/SEA-0001");
  expect(await screen.findByLabelText("Présence de Mialy Rajaona")).toHaveValue("pending");
  otherPortal(markAllPresent);
  expect(screen.getByLabelText("Présence de Mialy Rajaona")).toHaveValue("present");
}, 30000);

it("garde la saisie en cours et refuse d’écraser une version plus récente", async () => {
  mockAttendance.open("SEA-0001", actor);
  await open("/presences/seances/SEA-0001");
  fireEvent.change(await screen.findByLabelText("Présence de Mialy Rajaona"), { target: { value: "absent" } });
  otherPortal(markAllPresent);
  expect(screen.getByLabelText("Présence de Mialy Rajaona")).toHaveValue("absent");
  expect(screen.getByText("Cette feuille a été modifiée dans un autre portail.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Enregistrer les présences" }));
  expect(screen.getByText("Cette feuille a été modifiée. Rechargez-la pour voir la dernière version.")).toBeInTheDocument();
  expect(screen.getByLabelText("Présence de Mialy Rajaona")).toHaveValue("absent");
  fireEvent.click(screen.getByRole("button", { name: "Recharger la feuille" }));
  expect(screen.getByLabelText("Présence de Mialy Rajaona")).toHaveValue("present");
  expect(screen.queryByText("Cette feuille a été modifiée dans un autre portail.")).not.toBeInTheDocument();
}, 30000);

function gradeAll() {
  const item = mockEvaluations.list().find(({ id }) => id === "EVAL-0001")!;
  mockEvaluations.saveGrades(item.id, item.revision, item.rows.map(({ studentId }) => ({ studentId, status: "scored" as const, rawScore: 14, comment: "" })), actor.id);
}

it("affiche les notes enregistrées ailleurs, sans remplacer une saisie en cours", async () => {
  mockEvaluations.transition("EVAL-0001", 1, "entry", actor.id);
  await open("/evaluations/EVAL-0001/notes");
  expect(await screen.findByLabelText("Note de Mialy Rajaona")).toHaveValue(null);
  otherPortal(gradeAll);
  expect(screen.getByLabelText("Note de Mialy Rajaona")).toHaveValue(14);
  fireEvent.change(screen.getByLabelText("Note de Mialy Rajaona"), { target: { value: "9" } });
  otherPortal(() => {
    const item = mockEvaluations.list().find(({ id }) => id === "EVAL-0001")!;
    mockEvaluations.saveGrades(item.id, item.revision, [{ studentId: "ETU-2602121", status: "scored", rawScore: 16, comment: "" }], actor.id);
  });
  expect(screen.getByLabelText("Note de Mialy Rajaona")).toHaveValue(9);
  fireEvent.click(screen.getByRole("button", { name: "Recharger la feuille" }));
  expect(screen.getByLabelText("Note de Mialy Rajaona")).toHaveValue(16);
}, 30000);

const evaluation = () => mockEvaluations.list().find(({ id }) => id === "EVAL-0001")!;
const mialyGrade = () => evaluation().rows.find(({ studentId }) => studentId === "ETU-2602121")!;
const dialog = () => within(screen.getByRole("dialog"));
const staleEvaluation = /^Cette évaluation a été modifiée/;

function advance(...steps: Parameters<typeof mockEvaluations.transition>[2][]) {
  for (const step of steps) mockEvaluations.transition("EVAL-0001", evaluation().revision, step, actor.id);
}

it("refuse une correction de note préparée sur une version dépassée", async () => {
  advance("entry");
  gradeAll();
  advance("review", "validated", "published");
  await open("/evaluations/EVAL-0001/notes");
  fireEvent.click(await screen.findByRole("button", { name: "Corriger la note de Mialy Rajaona" }));
  fireEvent.change(dialog().getByLabelText("Note de Mialy Rajaona"), { target: { value: "12" } });
  fireEvent.change(dialog().getByLabelText("Motif de la correction"), { target: { value: "Barème revu" } });
  otherPortal(() => mockEvaluations.correct("EVAL-0001", evaluation().revision,
    { studentId: "ETU-2602121", status: "scored", rawScore: 16, comment: "Copie retrouvée" }, "Copie retrouvée", actor.id));
  fireEvent.click(dialog().getByRole("button", { name: "Enregistrer la correction" }));
  expect(dialog().getByText(staleEvaluation)).toBeInTheDocument();
  expect(mialyGrade().rawScore).toBe(16);
  fireEvent.click(dialog().getByRole("button", { name: "Annuler" }));
  expect(within(screen.getByRole("row", { name: /Mialy Rajaona/ })).getAllByText("16 / 20")).not.toHaveLength(0);
}, 30000);

it("refuse un import de notes préparé sur une version dépassée", async () => {
  advance("entry");
  await open("/evaluations/EVAL-0001/notes");
  fireEvent.click(await screen.findByRole("button", { name: "Importer un CSV" }));
  const csv = "matricule;note\nETU-2602121;8\n";
  const file = new File([csv], "notes.csv", { type: "text/csv" });
  Object.defineProperty(file, "arrayBuffer", { value: async () => new TextEncoder().encode(csv).buffer });
  fireEvent.change(dialog().getByLabelText("Fichier CSV"), { target: { files: [file] } });
  fireEvent.click(dialog().getByRole("button", { name: "Prévisualiser le fichier" }));
  await dialog().findByText("8 / 20");
  otherPortal(gradeAll);
  fireEvent.click(dialog().getByRole("button", { name: "Importer les lignes valides" }));
  expect(dialog().getByText(staleEvaluation)).toBeInTheDocument();
  expect(mialyGrade().rawScore).toBe(14);
}, 30000);

it("ne soumet pas des notes changées pendant la confirmation", async () => {
  advance("entry");
  gradeAll();
  await open("/evaluations/EVAL-0001/notes");
  fireEvent.click(await screen.findByRole("button", { name: "Soumettre à vérification" }));
  otherPortal(() => mockEvaluations.saveGrades("EVAL-0001", evaluation().revision,
    [{ studentId: "ETU-2602121", status: "scored", rawScore: 3, comment: "" }], actor.id));
  fireEvent.click(dialog().getByRole("button", { name: "Confirmer" }));
  expect(dialog().getByText(staleEvaluation)).toBeInTheDocument();
  expect(evaluation().status).toBe("entry");
}, 30000);

it("refuse une correction de présence et une clôture préparées sur une feuille dépassée", async () => {
  const staleSheet = "Cette feuille a été modifiée. Rechargez-la pour voir la dernière version.";
  const mialy = () => mockAttendance.list().sheets[0].rows.find(({ studentId }) => studentId === "ETU-2602121")!;
  mockAttendance.open("SEA-0001", actor);
  markAllPresent();
  await open("/presences/seances/SEA-0001");
  fireEvent.click(await screen.findByRole("button", { name: "Clôturer l’appel" }));
  otherPortal(() => {
    const [sheet] = mockAttendance.list().sheets;
    mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => ({ ...row, status: "absent" as const })), actor, sheet.revision ?? 0);
  });
  fireEvent.click(dialog().getByRole("button", { name: "Confirmer" }));
  expect(dialog().getByText(staleSheet)).toBeInTheDocument();
  expect(mockAttendance.list().sheets[0].status).toBe("inProgress");
  fireEvent.click(dialog().getByRole("button", { name: "Revenir à la feuille" }));
  expect(screen.getByLabelText("Présence de Mialy Rajaona")).toHaveValue("absent");

  otherPortal(() => mockAttendance.transition("SEA-0001", "close", actor));
  fireEvent.click(screen.getByRole("button", { name: "Corriger Mialy Rajaona" }));
  fireEvent.change(dialog().getByLabelText("Motif de la correction"), { target: { value: "Vérification" } });
  otherPortal(() => mockAttendance.correct("SEA-0001", { studentId: "ETU-2602121", status: "present", minutes: 0 }, "Arrivée confirmée", actor));
  fireEvent.click(dialog().getByRole("button", { name: "Enregistrer la correction" }));
  expect(dialog().getByText(staleSheet)).toBeInTheDocument();
  expect(mialy().status).toBe("present");
}, 30000);
