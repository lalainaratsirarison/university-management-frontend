import { render, screen } from "@testing-library/react";
import { getNavigationLinks } from "@university/ui";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { FinanceNavigation } from "./features/finance/FinanceNavigation";
import { adminNavigation, buildAdminNavigation, managementNavigation, type AdminNavigationRights } from "./layouts/adminNavigation";

const everything = new Proxy({}, { get: () => true }) as AdminNavigationRights;
const nothing = new Proxy({}, { get: () => false }) as AdminNavigationRights;
const paths = (rights: AdminNavigationRights) => {
  const { entries, footer } = buildAdminNavigation(rights);
  return getNavigationLinks([...entries, ...footer]).map(({ to }) => to);
};

describe("menu de l’administration", () => {
  it("donne accès une seule fois à chaque page de l’administration", () => {
    const expected = [...Object.values(adminNavigation), ...Object.values(managementNavigation)].map(({ to }) => to);
    expect(paths(everything).sort()).toEqual(expected.sort());
  });

  it("ne montre que l’accueil sans aucun droit", () => {
    expect(paths(nothing)).toEqual(["/"]);
    expect(buildAdminNavigation(nothing).mobile.map(({ to }) => to)).toEqual(["/"]);
  });

  it("choisit quatre accès mobiles autorisés", () => {
    expect(buildAdminNavigation(everything).mobile.map(({ to }) => to)).toEqual(["/", "/etudiants", "/presences", "/finance"]);
    const accountant = new Proxy({}, { get: (_, key) => key === "canReadFinance" || key === "canReadStudents" }) as AdminNavigationRights;
    expect(buildAdminNavigation(accountant).mobile.map(({ to }) => to)).toEqual(["/", "/etudiants", "/finance"]);
  });

  it("montre quatre groupes financiers et les pages du groupe ouvert", () => {
    render(<MemoryRouter initialEntries={["/finance/recus"]}><FinanceNavigation /></MemoryRouter>);
    expect(screen.getAllByRole("link").map(({ textContent }) => textContent))
      .toEqual(["Suivi", "Encaissement", "Facturation", "Tarifs", "Paiements", "Reçus", "Remboursements", "Caisse"]);
    expect(screen.getByRole("link", { name: "Encaissement" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "Reçus" })).toHaveAttribute("aria-current", "page");
  });
});
