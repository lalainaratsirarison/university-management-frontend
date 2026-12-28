import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, it, vi } from "vitest";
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
  fireEvent.click(await screen.findByRole("button", { name: "Marc Laurent · Enseignant" }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
}

it("demande une connexion puis ouvre la page demandée", async () => {
  renderApp("/presences");
  expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
  await signIn();
  expect(await screen.findByRole("heading", { name: "Présences" })).toBeInTheDocument();
});

it("affiche le compte enseignant puis le déconnecte", async () => {
  renderApp("/");
  await signIn();
  expect(await screen.findByRole("link", { name: "Profil de Marc Laurent" })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button", { name: "Se déconnecter" })[0]);
  expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
});
