import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, configure, fireEvent, render, screen, within } from "@testing-library/react";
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
  const profile = screen.queryByRole("button", { name: "Administration" });
  fireEvent.click(profile ?? await screen.findByRole("button", { name: "Administration" }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
}
const rows = () => screen.queryByRole("table") ? screen.getAllByRole("row").length - 1 : 0;

// Chaque vue affiche exactement le nombre de lignes qu’elle annonce.
it.each([
  ["/utilisateurs", "Statut du compte"], ["/sessions", "Statut de la session"], ["/audit", "Statut de l’événement"],
  ["/referentiels", "Choisir un référentiel"], ["/numerotation", "Réinitialisation"], ["/feature-flags", "Environnement"],
  ["/retention", "Statut de la règle"],
  ["/roles", "Statut du rôle"], ["/enseignants", "Statut de l’enseignant"], ["/evaluations", "Statut de l’évaluation"], ["/notes", "Statut de l’évaluation"],
  ["/notes/publiees", "Statut de l’évaluation"], ["/examens", "Statut de l’épreuve"], ["/examens/sessions", "Statut de la session"],
  ["/presences", "Statut de l’appel"], ["/presences/justificatifs", "Statut du justificatif"], ["/bulletins", "Statut du bulletin"],
  ["/finance/factures", "Statut de la facture"], ["/finance/paiements", "Statut du paiement"], ["/finance/charges", "Statut de la charge"],
  ["/finance/tarifs", "Statut du tarif"], ["/finance/caisse", "Statut de la caisse"], ["/finance/remises", "Statut de la remise"],
  ["/finance/remboursements", "Statut du remboursement"], ["/documents", "Statut du document"], ["/documents/modeles", "Document produit"],
  ["/annees-universitaires", "Statut de l’année"], ["/classes", "Statut de la classe"], ["/programmes", "Statut du programme"], ["/enseignements", "Statut de l’enseignement"],
])("accorde les vues et le tableau (%s)", async (path, label) => {
  await open(path);
  const views = within(await screen.findByRole("group", { name: label })).getAllByRole("button");
  expect(views.length).toBeGreaterThan(1);
  expect(document.querySelector(".ui-metrics")).toBeNull();
  for (const view of views) {
    fireEvent.click(view);
    expect(view).toHaveAttribute("aria-pressed", "true");
    const count = Number(view.querySelector("span")!.textContent);
    expect(rows()).toBe(count);
  }
  cleanup();
});

it("montre l’aperçu du compte choisi", async () => {
  await open("/utilisateurs");
  const link = await screen.findByRole("link", { name: "Marc Laurent" });
  act(() => link.focus());
  const preview = within(screen.getByRole("complementary", { name: "Aperçu du compte" }));
  expect(preview.getByRole("heading", { name: "Marc Laurent" })).toBeInTheDocument();
  expect(preview.getByRole("link", { name: "Ouvrir le compte" })).toHaveAttribute("href", "/utilisateurs/ADM-008");
});

it("montre l’aperçu de l’enseignant choisi", async () => {
  await open("/enseignants");
  const link = await screen.findByRole("link", { name: "Marc Laurent" });
  act(() => link.focus());
  const preview = within(screen.getByRole("complementary", { name: "Aperçu de l’enseignant" }));
  expect(preview.getByRole("link", { name: "Ouvrir la fiche" })).toHaveAttribute("href", expect.stringMatching(/^\/enseignants\/ENS-/));
});

it("signale la rubrique ouverte", async () => {
  await open("/presences/justificatifs");
  const nav = within(await screen.findByRole("navigation", { name: "Rubriques des présences" }));
  expect(nav.getByRole("link", { name: "Justificatifs" })).toHaveAttribute("aria-current", "page");
  expect(nav.getByRole("link", { name: "Séances" })).not.toHaveAttribute("aria-current");
});
