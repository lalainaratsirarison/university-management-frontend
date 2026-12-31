import { fireEvent, render, screen, within } from "@testing-library/react";
import { Home } from "lucide-react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CommandSearch } from "./CommandSearch";
import { PortalLayout } from "../../layouts/PortalLayout";

function Where() { return <p data-testid="where">{useLocation().pathname}</p>; }
const people = [{ id: "1", group: "Étudiants", label: "Mialy Rajaona", detail: "ETU-1", to: "/etudiants/1" },
  { id: "2", group: "Étudiants", label: "Mialy Rabe", to: "/etudiants/2" }];
function show(onSearch?: (query: string) => typeof people) {
  render(<MemoryRouter><PortalLayout space="Administration" name="Claire" mobile={[]} onSearch={onSearch}
    navigation={[{ to: "/", label: "Accueil", icon: Home }, { to: "/presences", label: "Présences", icon: Home }]}><Where /></PortalLayout></MemoryRouter>);
}
const open = () => fireEvent.keyDown(document.body, { key: "k", ctrlKey: true });
const input = () => within(screen.getByRole("dialog", { name: "Rechercher" })).getByRole("searchbox");
const type = (value: string) => fireEvent.change(input(), { target: { value } });

describe("recherche globale", () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
  });

  it.each([{ ctrlKey: true }, { metaKey: true }])("s’ouvre au clavier %o", (modifier) => {
    show();
    fireEvent.keyDown(document.body, { key: "k", ...modifier });
    expect(input()).toBeInTheDocument();
  });

  it("ouvre le premier résultat avec Entrée", () => {
    show(() => people); open(); type("mialy");
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(screen.getByTestId("where")).toHaveTextContent("/etudiants/1");
    expect(screen.queryByRole("dialog", { name: "Rechercher" })).not.toBeInTheDocument();
  });

  it("parcourt les résultats avec les flèches", () => {
    show(() => people); open(); type("mialy");
    fireEvent.keyDown(input(), { key: "ArrowDown" });
    const first = screen.getByRole("link", { name: /Mialy Rajaona/ });
    expect(first).toHaveFocus();
    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(screen.getByRole("link", { name: /Mialy Rabe/ })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: "ArrowUp" });
    fireEvent.keyDown(document.activeElement!, { key: "ArrowUp" });
    expect(input()).toHaveFocus();
  });

  it("trouve une rubrique sans accent et sans interroger les dossiers pour un seul caractère", () => {
    const search = vi.fn(() => people);
    show(search); open(); type("p");
    expect(search).not.toHaveBeenCalled();
    type("presences");
    expect(screen.getByRole("group", { name: "Rubriques" })).toHaveTextContent("Présences");
  });

  it("indique une recherche sans résultat ou impossible", () => {
    show((query) => { if (query === "panne") throw new Error("illisible"); return []; }); open(); type("zzz");
    expect(screen.getByRole("status")).toHaveTextContent("Aucun résultat");
    type("panne");
    expect(screen.getByRole("status")).toHaveTextContent("Les dossiers n’ont pas pu être lus");
  });

  it("place le curseur dans le champ, même si le navigateur vise d’abord le bouton de fermeture", () => {
    const showModal = vi.spyOn(HTMLDialogElement.prototype, "showModal").mockImplementation(function (this: HTMLDialogElement) {
      this.open = true;
      this.querySelector("button")?.focus();
    });
    render(<MemoryRouter><CommandSearch open onClose={() => {}} sections={[]} placeholder="Rechercher" /></MemoryRouter>);
    expect(input()).toHaveFocus();
    showModal.mockRestore();
  });
});
