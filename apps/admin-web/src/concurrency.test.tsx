import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, it, vi } from "vitest";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import App from "./App";

configure({ asyncUtilTimeout: 12000 });

const actor = { id: "ADM-008", roles: ["ENSEIGNANT"] };
const saved = new Map<string, string>();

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
