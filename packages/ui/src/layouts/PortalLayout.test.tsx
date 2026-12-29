import { fireEvent, render, screen, within } from "@testing-library/react";
import { BookOpen, Home, Settings, Users } from "lucide-react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { NavigationEntry, NavigationItem } from "../components/navigation/PortalNavigation";
import { PortalLayout } from "./PortalLayout";

const home: NavigationItem = { to: "/", label: "Accueil", icon: Home };
const students: NavigationEntry = { id: "students", label: "Étudiants", icon: Users, count: 3, items: [
  { to: "/etudiants", label: "Dossiers", icon: Users, count: 3 }, { to: "/etudiants/import", label: "Import CSV", icon: Users },
] };
const finance: NavigationEntry = { id: "finance", label: "Finance", icon: BookOpen, items: [
  { to: "/finance", label: "Suivi", icon: BookOpen, pages: [{ to: "/finance", label: "Vue financière", icon: BookOpen }] },
  { to: "/finance/paiements", label: "Encaissement", icon: BookOpen, pages: [
    { to: "/finance/paiements", label: "Paiements", icon: BookOpen }, { to: "/finance/recus", label: "Reçus", icon: BookOpen }] },
] };
const footer: NavigationEntry[] = [{ to: "/parametres", label: "Réglages", icon: Settings }];

function show(path = "/") {
  return render(<MemoryRouter initialEntries={[path]}>
    <PortalLayout space="Administration" name="Claire Moreau" navigation={[home, students, finance]} footer={footer} mobile={[home]}>Contenu</PortalLayout>
  </MemoryRouter>);
}
const menu = () => within(screen.getByRole("navigation", { name: "Navigation principale" }));

describe("menu des portails", () => {
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.mocked(localStorage.getItem).mockImplementation((key) => values.get(key) ?? null);
    vi.mocked(localStorage.setItem).mockImplementation((key, value) => { values.set(key, value); });
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
  });

  it("déplie la rubrique ouverte et ne marque qu’une seule page courante", () => {
    show("/etudiants/import");
    expect(menu().getByRole("button", { name: "Étudiants" })).toHaveAttribute("aria-expanded", "true");
    expect(menu().getByRole("link", { name: "Import CSV" })).toHaveAttribute("aria-current", "page");
    expect(menu().getByRole("link", { name: "Dossiers" })).not.toHaveAttribute("aria-current");
  });

  it("rattache une page de groupe à son entrée", () => {
    show("/finance/recus");
    expect(menu().getByRole("link", { name: "Encaissement" })).toHaveAttribute("aria-current", "page");
    expect(menu().getByRole("link", { name: "Suivi" })).not.toHaveAttribute("aria-current");
  });

  it("se replie avec Échap et rend le focus à la rubrique", () => {
    show();
    const group = menu().getByRole("button", { name: "Étudiants" });
    expect(group).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(group);
    fireEvent.keyDown(menu().getByRole("link", { name: "Dossiers" }), { key: "Escape" });
    expect(group).toHaveAttribute("aria-expanded", "false");
    expect(group).toHaveFocus();
  });

  it("annonce les éléments en attente sans changer le nom de la rubrique", () => {
    show();
    expect(menu().getByRole("button", { name: "Étudiants" })).toHaveAccessibleDescription("3 en attente");
  });

  it("se souvient du menu réduit", () => {
    const view = show();
    fireEvent.click(screen.getByRole("button", { name: "Réduire le menu" }));
    view.unmount();
    show();
    expect(screen.getByRole("button", { name: "Agrandir le menu" })).toBeInTheDocument();
  });

  it("retrouve une page de groupe depuis la recherche", () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: /^Rechercher/ }));
    const dialog = within(screen.getByRole("dialog"));
    fireEvent.change(dialog.getByRole("searchbox"), { target: { value: "reçu" } });
    expect(dialog.getByRole("link", { name: "Reçus" })).toHaveAttribute("href", "/finance/recus");
  });
});
