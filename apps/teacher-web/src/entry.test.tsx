import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { useMemoryStorage } from "@university/mocks/portals/testData";
import App from "./App";

configure({ asyncUtilTimeout: 5000 });
useMemoryStorage();
beforeEach(() => { vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 8, 7, 9) }); });
afterEach(() => { vi.useRealTimers(); });

async function open(path: string) {
  render(<QueryClientProvider client={new QueryClient()}><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></QueryClientProvider>);
  fireEvent.click(await screen.findByRole("button", { name: "Marc Laurent · Enseignant" }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
  return within(await screen.findByRole("group", { name: "Enregistrement" }));
}

it("suit la progression de l’appel à côté du bouton d’enregistrement", async () => {
  mockAttendance.open("SEA-0001", { id: "ADM-001", roles: ["ADMIN"] });
  const bar = await open("/presences/seances/SEA-0001");
  expect(bar.getByRole("status")).toHaveTextContent("0 sur 2 renseignés");
  expect(bar.getByRole("button", { name: "Enregistrer les présences" })).toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox", { name: "Présent · Mialy Rajaona" }));
  expect(bar.getByRole("status")).toHaveTextContent("1 sur 2 renseignés, modifications non enregistrées");
  fireEvent.click(bar.getByRole("button", { name: "Enregistrer les présences" }));
  expect(bar.getByRole("status")).toHaveTextContent(/^1 sur 2 renseignés$/);
});

it("suit la progression des notes à côté du bouton d’enregistrement", async () => {
  mockEvaluations.transition("EVAL-0001", 1, "entry", "ADM-001");
  const bar = await open("/evaluations/EVAL-0001/notes");
  fireEvent.change(screen.getByLabelText("Note de Mialy Rajaona"), { target: { value: "14" } });
  expect(bar.getByRole("status")).toHaveTextContent("1 sur 2 renseignés, modifications non enregistrées");
  fireEvent.click(bar.getByRole("button", { name: "Annuler les modifications" }));
  expect(bar.getByRole("status")).toHaveTextContent(/^0 sur 2 renseignés$/);
});
