import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, it, vi } from "vitest";
import { adminId, studentAccountId } from "@university/mocks/accounts/fixtures";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import { mockSessions, sessionsStorageKey } from "@university/mocks/session/mockSessions";
import { studentSession } from "@university/mocks/session/portalSessions";
import App from "./App";

configure({ asyncUtilTimeout: 5000 });

const saved = new Map<string, string>();

beforeEach(() => {
  saved.clear();
  sessionStorage.clear();
  vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
  vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
  vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
});

function renderApp(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 5 * 60 * 1000 } } });
  return render(<QueryClientProvider client={client}>
    <MemoryRouter initialEntries={[path]}><App /></MemoryRouter>
  </QueryClientProvider>);
}

async function signIn() {
  fireEvent.click(await screen.findByRole("button", { name: "Mialy Rajaona · Étudiante" }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
}

function storageChanged(key: string) {
  act(() => { window.dispatchEvent(new StorageEvent("storage", { key })); });
}

it("demande une connexion puis ouvre la page demandée", async () => {
  renderApp("/notes");
  expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
  await signIn();
  expect(await screen.findByRole("heading", { name: "Notes et résultats" })).toBeInTheDocument();
});

it("affiche le compte étudiant puis le déconnecte", async () => {
  renderApp("/");
  await signIn();
  expect(await screen.findByRole("link", { name: "Profil de Mialy Rajaona" })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button", { name: "Se déconnecter" })[0]);
  expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
});

it("ferme le portail quand la session est révoquée dans l’administration", async () => {
  renderApp("/");
  await signIn();
  await screen.findByRole("link", { name: "Profil de Mialy Rajaona" });
  const { id } = studentSession.read()!;
  await mockSessions.revoke([id], { id: "SES-admin", accountId: adminId });
  storageChanged(sessionsStorageKey);
  expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
});

it("ferme le portail quand le compte est suspendu", async () => {
  renderApp("/");
  await signIn();
  await screen.findByRole("link", { name: "Profil de Mialy Rajaona" });
  const account = mockAccounts.list().find(({ id }) => id === studentAccountId)!;
  await mockAccounts.update(studentAccountId, { ...account, status: "SUSPENDU" }, adminId);
  storageChanged("inedit.admin.demo.accounts.v1");
  expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
});
