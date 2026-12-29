import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import { useMemoryStorage } from "@university/mocks/portals/testData";
import App from "./App";

configure({ asyncUtilTimeout: 12000 });
useMemoryStorage();

async function open(path: string) {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <MemoryRouter initialEntries={[path]}><App /></MemoryRouter>
  </QueryClientProvider>);
  fireEvent.click(await screen.findByRole("button", { name: "Administration" }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
  await screen.findByRole("heading", { level: 1, name: "Étudiants et inscriptions" });
}
const views = () => within(screen.getByRole("group", { name: "Statut d’inscription" }));
const preview = () => within(screen.getByRole("complementary", { name: "Aperçu du dossier" }));

it("ouvre la vue demandée et affiche tous les étudiants sans changer de page", async () => {
  await open("/etudiants?inscription=pending");
  expect(views().getByRole("button", { name: "En attente 3" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getAllByRole("row")).toHaveLength(4);
  fireEvent.click(views().getByRole("button", { name: "Toutes 14" }));
  expect(screen.getAllByRole("row")).toHaveLength(15);
  expect(views().getAllByRole("button").map(({ textContent }) => textContent)).toEqual(["Toutes 14", "Active 10", "En attente 3", "Terminée 0", "Suspendue 1"]);
});

it("montre l’aperçu de la ligne choisie et garde les filtres au retour du dossier", async () => {
  await open("/etudiants?q=licence");
  act(() => screen.getByRole("link", { name: "Léa Moreau" }).focus());
  expect(preview().getByRole("heading", { name: "Léa Moreau" })).toBeInTheDocument();
  expect(preview().getByText("lea.moreau@etu.example.test")).toBeInTheDocument();
  fireEvent.click(preview().getByRole("link", { name: "Ouvrir le dossier" }));
  expect(await screen.findByRole("heading", { level: 1, name: "Léa Moreau" })).toBeInTheDocument();
  fireEvent.click(within(screen.getByRole("navigation", { name: "Fil d’Ariane" })).getByRole("link", { name: "Étudiants" }));
  expect(await screen.findByRole("searchbox", { name: "Rechercher un étudiant" })).toHaveValue("licence");
});

it("permet d’effacer les filtres depuis une liste vide", async () => {
  await open("/etudiants?q=introuvable");
  expect(screen.getByText("Aucun étudiant trouvé")).toBeInTheDocument();
  expect(screen.queryByRole("complementary", { name: "Aperçu du dossier" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Effacer les filtres" }));
  expect(screen.getAllByRole("row")).toHaveLength(15);
});
