import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, it, vi } from "vitest";
import { adminId, studentAccountId } from "@university/mocks/accounts/fixtures";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import type { Evaluation } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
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

const evaluationsKey = "inedit.admin.demo.evaluations.v1";

function gradeSheet() {
  const item = mockEvaluations.create({ title: "Partiel d’algorithmique", description: "", offerId: "COURS-0001", activityId: "",
    targetKey: "", type: "DEVOIR", date: "2026-10-05", maxScore: 30, passingScore: 15, coefficient: 2 }, adminId);
  const open = mockEvaluations.transition(item.id, item.revision, "entry", adminId);
  return mockEvaluations.saveGrades(open.id, open.revision, open.rows.map(({ studentId }) => ({
    studentId, status: "scored" as const, rawScore: studentId === "ETU-2602121" ? 27 : 12, comment: "" })), adminId);
}

function publish(sheet: Evaluation) {
  return (["review", "validated", "published"] as const)
    .reduce((item, next) => mockEvaluations.transition(item.id, item.revision, next, adminId), sheet);
}

it("n’affiche la note qu’après publication, dans la page déjà ouverte", async () => {
  const sheet = gradeSheet();
  renderApp("/notes");
  await signIn();
  expect(await screen.findByText("Aucune note publiée")).toBeInTheDocument();
  publish(sheet);
  storageChanged(evaluationsKey);
  const table = within(await screen.findByRole("table", { name: "Notes publiées" }));
  expect(table.getByText("Partiel d’algorithmique")).toBeInTheDocument();
  expect(table.getByText("27 / 30")).toBeInTheDocument();
  expect(table.getByText("18 / 20")).toBeInTheDocument();
  expect(table.queryByText("12 / 30")).not.toBeInTheDocument();
});

it("retire les notes après la réinitialisation de la démonstration", async () => {
  publish(gradeSheet());
  renderApp("/notes");
  await signIn();
  await screen.findByRole("table", { name: "Notes publiées" });
  mockEvaluations.reset();
  storageChanged(evaluationsKey);
  expect(await screen.findByText("Aucune note publiée")).toBeInTheDocument();
});

it("affiche sur l’accueil les notes publiées, sans moyenne figée", async () => {
  publish(gradeSheet());
  renderApp("/");
  await signIn();
  expect(await screen.findByText("Partiel d’algorithmique")).toBeInTheDocument();
  expect(screen.getByText("27 / 30")).toBeInTheDocument();
  expect(screen.queryByText("Moyenne générale")).not.toBeInTheDocument();
});

it.each(["/", "/notes"])("signale des notes illisibles au lieu d’annoncer qu’il n’y en a pas (%s)", async (path) => {
  localStorage.setItem(evaluationsKey, "{abîmé");
  renderApp(path);
  await signIn();
  expect(await screen.findByText("Les notes n’ont pas pu être chargées.")).toBeInTheDocument();
  expect(screen.queryByText("Aucune note publiée")).not.toBeInTheDocument();
});
