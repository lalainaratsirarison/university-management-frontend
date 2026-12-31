import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, expect, it, vi } from "vitest";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { useMemoryStorage } from "@university/mocks/portals/testData";
import { initialRoles } from "@university/mocks/roles/fixtures";
import App from "./App";

configure({ asyncUtilTimeout: 12000 });
const saved = useMemoryStorage();
const actor = { id: "ADM-008", roles: ["ENSEIGNANT"] };

beforeAll(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.open = true; } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.open = false; } },
  });
});

async function open(profile = "Administration") {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <MemoryRouter initialEntries={["/"]}><App /></MemoryRouter>
  </QueryClientProvider>);
  fireEvent.click(await screen.findByRole("button", { name: profile }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
}
const menu = () => within(screen.getByRole("navigation", { name: "Navigation principale" }));

it("mène à une décision en un clic, avec le même compte dans le menu", async () => {
  await open();
  expect(await screen.findByRole("heading", { level: 1, name: "3 éléments attendent une décision" })).toBeInTheDocument();
  expect(menu().getByRole("button", { name: "Étudiants" })).toHaveAccessibleDescription("3 en attente");
  fireEvent.click(screen.getByRole("link", { name: "Ouvrir : Inscriptions à valider" }));
  const table = within(await screen.findByRole("table", { name: "Liste des étudiants" }));
  expect(table.getAllByRole("row")).toHaveLength(4);
});

it("ajoute une décision dès qu’un autre portail la crée", async () => {
  await open();
  await screen.findByRole("heading", { level: 1, name: /attendent une décision/ });
  act(() => {
    const [sheet] = mockAttendance.open("SEA-0001", actor).sheets;
    mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => ({ ...row, status: "absent" as const })), actor, sheet.revision ?? 0);
    mockAttendance.transition("SEA-0001", "close", actor);
    mockAttendance.submitProof({ occurrenceId: "SEA-0001", studentId: "ETU-2602121", type: "medical", reason: "Grippe" }, actor);
    window.dispatchEvent(new StorageEvent("storage"));
  });
  expect(screen.getByRole("heading", { level: 1, name: "4 éléments attendent une décision" })).toBeInTheDocument();
  expect(menu().getByRole("link", { name: "Présences" })).toHaveAccessibleDescription("1 en attente");
});

it("ne propose aucune décision à la Direction", async () => {
  await open("Direction · lecture seule");
  expect(await screen.findByRole("heading", { level: 1, name: "Vue du jour" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "À traiter" })).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /^Ouvrir : / })).not.toBeInTheDocument();
  expect(menu().getByRole("button", { name: "Étudiants" })).not.toHaveAccessibleDescription(/attente/);
});

it("signale des données illisibles au lieu d’annoncer que tout est traité", async () => {
  saved.set("inedit.admin.demo.attendance.v1", "{abîmé");
  await open();
  expect(await screen.findByText("Les éléments à traiter n’ont pas pu être lus.")).toBeInTheDocument();
  expect(screen.queryByText(/Rien n’attend/)).not.toBeInTheDocument();
  saved.delete("inedit.admin.demo.attendance.v1");
  fireEvent.click(screen.getAllByRole("button", { name: "Réessayer" })[0]);
  expect(screen.getByRole("heading", { level: 1, name: "3 éléments attendent une décision" })).toBeInTheDocument();
});

it("propose de réessayer quand l’année universitaire est illisible", async () => {
  saved.set("inedit.admin.demo.academic-years.v1", "{abîmé");
  await open();
  expect(await screen.findByText("Cette page n’a pas pu être affichée.")).toBeInTheDocument();
  saved.delete("inedit.admin.demo.academic-years.v1");
  fireEvent.click(screen.getByRole("button", { name: "Réessayer" }));
  expect(await screen.findByRole("heading", { level: 1, name: "3 éléments attendent une décision" })).toBeInTheDocument();
});

it("montre l’état des appels seulement avec le droit de lire les présences", async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 8, 7, 9) });
  try {
    const without = initialRoles.map((role) => ({ ...role, permissions: role.permissions.filter((entry) => entry !== "attendance.read") }));
    localStorage.setItem("inedit.admin.demo.roles.v5", JSON.stringify(without));
    await open("Direction · lecture seule");
    expect(await screen.findByText("Algorithmique et programmation")).toBeInTheDocument();
    expect(screen.queryByText("Appel à faire")).not.toBeInTheDocument();
  } finally { vi.useRealTimers(); }
});
