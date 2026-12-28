import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { webcrypto } from "node:crypto";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { documentFiles } from "@university/mocks/documents/documentFiles";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { mockExams } from "@university/mocks/exams/mockExams";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { mockAdjustments } from "@university/mocks/finance/mockAdjustments";
import { mockPayments } from "@university/mocks/finance/mockPayments";
import { mockResults, publishedReports } from "@university/mocks/results/mockResults";
import { mockSchedule } from "@university/mocks/scheduling/mockSchedule";

configure({ asyncUtilTimeout: 5000 });

const saved = new Map<string, string>();

beforeAll(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.open = true; } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.open = false; } },
  });
});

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
    <MemoryRouter initialEntries={[path]} future={{ v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  </QueryClientProvider>);
}

async function signIn(label = "Administration") {
  fireEvent.click(await screen.findByRole("button", { name: label }));
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Se connecter" })); });
}

function fillForm(display: ReturnType<typeof within>, data: Record<string, string>) {
  Object.entries(data).forEach(([label, value]) => fireEvent.change(display.getByLabelText(label, { exact: true }), { target: { value } }));
}

describe("parcours administration sur mocks", () => {
  it("protège la liste des comptes et reprend la destination après connexion", async () => {
    renderApp("/utilisateurs");
    expect(await screen.findByRole("heading", { name: "Connexion à votre espace" })).toBeInTheDocument();
    expect(screen.queryByRole("table", { name: "Comptes utilisateurs" })).not.toBeInTheDocument();
    await signIn();
    expect(await screen.findByRole("heading", { name: "Gestion des comptes utilisateurs" })).toBeInTheDocument();
    expect(await screen.findByRole("table", { name: "Comptes utilisateurs" })).toBeInTheDocument();
  });

  it("crée le compte, détecte les doublons, enregistre les modifications et attribue un rôle qui persiste", async () => {
    const app = renderApp("/");
    await signIn();
    await screen.findByRole("heading", { name: "Gestion académique et campus" });
    fireEvent.click(await screen.findByRole("link", { name: "Gérer les utilisateurs" }));
    fireEvent.click(await screen.findByRole("link", { name: "Nouvel utilisateur" }));
    const creation = within(await screen.findByRole("dialog", { name: "Nouvel utilisateur" }));
    fillForm(creation, {
      "Prénom": "Camille", "Nom": "Rakoto", "Email universitaire": "claire.moreau@example.test",
      "Département ou faculté": "Service de scolarité",
    });
    fireEvent.click(creation.getByRole("button", { name: "Créer le compte" }));
    expect(await creation.findByRole("alert")).toHaveTextContent("Un compte utilise déjà cette adresse e-mail");
    fillForm(creation, { "Email universitaire": "camille.rakoto@example.test" });
    fireEvent.click(creation.getByRole("button", { name: "Créer le compte" }));
    expect(await screen.findByRole("heading", { name: "Camille Rakoto" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Compte de démonstration créé");

    fireEvent.click(screen.getByRole("link", { name: "Modifier le compte" }));
    await screen.findByRole("heading", { name: "Modifier le compte de Camille Rakoto" });
    fillForm(within(screen.getByRole("main")), { "Nom": "Rasoa", "Statut du compte": "ACTIF" });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les modifications" }));
    expect(await screen.findByRole("heading", { name: "Camille Rasoa" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Attribuer un rôle" }));
    const roleDialog = within(await screen.findByRole("dialog", { name: "Attribuer un rôle" }));
    fireEvent.change(roleDialog.getByLabelText("Rôle à attribuer"), { target: { value: "SCOLARITE" } });
    fireEvent.click(roleDialog.getByRole("button", { name: "Confirmer l’attribution" }));
    expect(await screen.findByText("Rôle attribué.")).toBeInTheDocument();

    app.unmount();
    renderApp("/utilisateurs");
    const search = await screen.findByRole("searchbox", { name: "Rechercher un compte" });
    fireEvent.change(search, { target: { value: "Camille Rasoa" } });
    const row = await screen.findByRole("row", { name: /Camille Rasoa/ });
    expect(row).toHaveTextContent("Scolarité");
    expect(row).toHaveTextContent("Actif");
  });

  it("refuse l’écran de création au profil Direction en lecture seule", async () => {
    renderApp("/utilisateurs/nouveau");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Accès interdit" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Revenir à la liste des utilisateurs" }));
    expect(await screen.findByRole("table", { name: "Comptes utilisateurs" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Nouvel utilisateur" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Claire Moreau" }));
    expect(await screen.findByRole("heading", { name: "Claire Moreau" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Attribuer un rôle" })).not.toBeInTheDocument();
  });
});

describe("rôles et matrice sur mocks", () => {
  it("crée et modifie un rôle, enregistre ses droits puis permet de l’attribuer à un compte", async () => {
    const app = renderApp("/roles");
    await signIn();
    expect(await screen.findByRole("table", { name: "Rôles du portail" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Nouveau rôle" }));
    const form = within(screen.getByRole("main"));
    fillForm(form, { "Nom du rôle": "Bibliothèque", "Code du rôle": "BIBLIOTHEQUE", "Description": "Gestion du fonds." });
    fireEvent.click(form.getByRole("button", { name: "Créer le rôle" }));
    expect(await screen.findByText("Rôle créé.")).toBeInTheDocument();
    fillForm(form, { "Nom du rôle": "Service bibliothèque" });
    fireEvent.click(form.getByRole("button", { name: "Enregistrer le rôle" }));
    expect(await screen.findByRole("heading", { name: "Service bibliothèque" })).toBeInTheDocument();
    expect(await screen.findByText("Rôle modifié.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Voir dans la matrice" }));
    const name = "Consulter les dossiers étudiants · Service bibliothèque";
    const permission = await screen.findByRole("switch", { name });
    expect(permission).not.toBeChecked();
    fireEvent.click(permission);
    expect(screen.getByText(/1 droit modifié/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Annuler les changements" }));
    expect(permission).not.toBeChecked();
    fireEvent.click(permission);
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les modifications" }));
    expect(await screen.findByText("Permissions enregistrées.")).toBeInTheDocument();

    app.unmount();
    renderApp("/roles/matrice?role=BIBLIOTHEQUE");
    expect(await screen.findByRole("switch", { name })).toBeChecked();
    const navigation = within(screen.getByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(navigation.getByRole("button", { name: "Comptes et sécurité" }));
    fireEvent.click(navigation.getByRole("link", { name: "Utilisateurs" }));
    fireEvent.click(await screen.findByRole("link", { name: "Julien Lefèvre" }));
    fireEvent.click(await screen.findByRole("button", { name: "Attribuer un rôle" }));
    const dialog = within(screen.getByRole("dialog", { name: "Attribuer un rôle" }));
    fireEvent.change(dialog.getByLabelText("Rôle à attribuer"), { target: { value: "BIBLIOTHEQUE" } });
    fireEvent.click(dialog.getByRole("button", { name: "Confirmer l’attribution" }));
    expect(await screen.findByText("Rôle attribué.")).toBeInTheDocument();
    expect(screen.getAllByText("Service bibliothèque").length).toBeGreaterThan(0);

    fireEvent.click(navigation.getByRole("button", { name: "Comptes et sécurité" }));
    fireEvent.click(navigation.getByRole("link", { name: "Rôles et permissions" }));
    fireEvent.click(await screen.findByRole("link", { name: "Service bibliothèque" }));
    fireEvent.click(await screen.findByRole("switch", { name: "Rôle actif" }));
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer le rôle" }));
    expect(await screen.findByText("Inactif")).toBeInTheDocument();
  });

  it("laisse la matrice consultable par la Direction et protège la colonne Administrateur", async () => {
    const app = renderApp("/roles/matrice");
    await signIn();
    const permission = "Gérer les rôles et permissions · Administrateur";
    expect(await screen.findByRole("switch", { name: permission })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Se déconnecter" }));
    app.unmount();
    renderApp("/roles/matrice");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("table", { name: "Matrice des permissions par rôle" })).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Saisir et modifier les notes · Enseignant" })).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Enregistrer les modifications" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Nouveau rôle" })).not.toBeInTheDocument();
  });
});


describe("sessions et audit sur mocks", () => {
  it("ouvre le sous-menu, révoque une session puis retrouve l’événement dans le journal", async () => {
    renderApp("/");
    await signIn();
    const navigation = within(await screen.findByRole("navigation", { name: "Navigation principale" }));
    const group = navigation.getByRole("button", { name: "Comptes et sécurité" });
    expect(group).toHaveAttribute("aria-expanded", "false");
    expect(navigation.queryByRole("link", { name: "Sessions utilisateurs" })).not.toBeInTheDocument();

    fireEvent.click(group);
    expect(group).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(navigation.getByRole("link", { name: "Sessions utilisateurs" }), { key: "Escape" });
    expect(group).toHaveAttribute("aria-expanded", "false");
    expect(group).toHaveFocus();

    fireEvent.click(group);
    fireEvent.click(navigation.getByRole("link", { name: "Sessions utilisateurs" }));
    const sessions = within(await screen.findByRole("table", { name: "Sessions utilisateur" }));
    const row = sessions.getByRole("row", { name: /Safari · iOS/ });
    fireEvent.click(within(row).getByRole("button", { name: /Révoquer la session/ }));
    const dialog = within(await screen.findByRole("dialog", { name: "Confirmer la révocation" }));
    fireEvent.click(dialog.getByRole("button", { name: "Confirmer la révocation" }));
    expect(await within(row).findByText("Révoquée")).toBeInTheDocument();
    expect(sessions.getByText("Cette session")).toBeInTheDocument();

    fireEvent.click(group);
    fireEvent.click(navigation.getByRole("link", { name: "Journal d’audit" }));
    await screen.findByRole("table", { name: "Événements du journal d’audit" });
    fireEvent.change(screen.getByRole("combobox", { name: "Filtrer par module" }), { target: { value: "Sessions" } });
    const audit = within(await screen.findByRole("table", { name: "Événements du journal d’audit" }));
    expect(audit.queryByText("Connexion réussie")).not.toBeInTheDocument();
    fireEvent.click(await audit.findByRole("button", { name: /Voir le détail de Session révoquée/ }));
    const detail = within(await screen.findByRole("dialog", { name: "Détail de l’événement" }));
    expect(detail.getAllByText("Claire Moreau", { selector: "dd" })).toHaveLength(2);
    expect(detail.getByText("192.0.2.12")).toBeInTheDocument();
  });

  it("réserve l’audit global aux profils habilités et permet de gérer ses propres sessions", async () => {
    renderApp("/audit");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Accès interdit" })).toBeInTheDocument();
    const navigation = within(screen.getByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(navigation.getByRole("button", { name: "Comptes et sécurité" }));
    expect(navigation.queryByRole("link", { name: "Journal d’audit" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: /Profil de / }));
    fireEvent.click(await screen.findByRole("link", { name: "Gérer mes sessions" }));
    const sessions = within(await screen.findByRole("table", { name: "Sessions utilisateur" }));
    expect(sessions.queryByRole("row", { name: /Safari · iOS/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Révoquer les autres sessions" }));
    const dialog = within(await screen.findByRole("dialog", { name: "Confirmer la révocation" }));
    fireEvent.click(dialog.getByRole("button", { name: "Confirmer la révocation" }));
    expect(await sessions.findByText("Révoquée")).toBeInTheDocument();
    expect(sessions.getByText("Cette session")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Révoquer les autres sessions" })).toBeDisabled();
  });
});

describe("paramètres et référentiels sur mocks", () => {
  it("ouvre le groupe Administration, valide les paramètres et les conserve après rechargement", async () => {
    const app = renderApp("/");
    await signIn();
    const menu = within(await screen.findByRole("navigation", { name: "Navigation principale" }));
    const group = menu.getByRole("button", { name: "Administration" });
    expect(menu.queryByRole("link", { name: "Paramètres système" })).not.toBeInTheDocument();
    fireEvent.click(group);
    expect(group).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(menu.getByRole("link", { name: "Paramètres système" }));
    await screen.findByRole("heading", { name: "Paramètres système" });
    const main = within(screen.getByRole("main"));
    fillForm(main, { "Nom de l’université": "Université de Tana", "Domaine e-mail officiel": "invalide" });
    const save = main.getByRole("button", { name: "Enregistrer les modifications" });
    fireEvent.click(save);
    expect(await main.findByRole("alert")).toHaveTextContent("Saisissez un domaine");
    fillForm(main, { "Domaine e-mail officiel": "@campus.example" });
    fireEvent.click(main.getByRole("switch", { name: "Nouvelles inscriptions" }));
    fireEvent.click(save);
    expect(await main.findByText("Paramètres enregistrés.")).toBeInTheDocument();

    app.unmount();
    renderApp("/parametres");
    expect(await screen.findByLabelText("Nom de l’université")).toHaveValue("Université de Tana");
    expect(screen.getByLabelText("Domaine e-mail officiel")).toHaveValue("campus.example");
    expect(screen.getByRole("switch", { name: "Nouvelles inscriptions" })).toBeChecked();
  });

  it("modifie un référentiel, conserve son code et journalise sa désactivation", async () => {
    renderApp("/referentiels");
    await signIn();
    expect(await screen.findByRole("table", { name: "Entrées du référentiel Pays" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Motifs d’absence" }));
    fireEvent.click(screen.getByRole("button", { name: "Ajouter une entrée" }));
    const creation = within(await screen.findByRole("dialog", { name: /Ajouter une entrée/ }));
    fillForm(creation, { "Code": "maladie", "Libellé": "Déplacement officiel" });
    fireEvent.click(creation.getByRole("button", { name: "Ajouter l’entrée" }));
    expect(await creation.findByRole("alert")).toHaveTextContent("Ce code existe déjà");
    fillForm(creation, { "Code": "deplacement" });
    fireEvent.click(creation.getByRole("button", { name: "Ajouter l’entrée" }));
    expect(await screen.findByText("Entrée ajoutée.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Modifier Déplacement officiel" }));
    const edition = within(await screen.findByRole("dialog", { name: /Modifier une entrée/ }));
    expect(edition.getByLabelText("Code")).toHaveAttribute("readonly");
    fillForm(edition, { "Libellé": "Déplacement autorisé" });
    fireEvent.click(edition.getByRole("button", { name: "Enregistrer" }));
    expect(await screen.findByText("Entrée modifiée.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Désactiver Déplacement autorisé" }));
    const status = within(await screen.findByRole("dialog", { name: "Désactiver cette entrée ?" }));
    fireEvent.click(status.getByRole("button", { name: "Confirmer la désactivation" }));
    const row = await screen.findByRole("row", { name: /DEPLACEMENT.*Déplacement autorisé.*Inactif/ });
    expect(within(row).getByRole("button", { name: "Activer Déplacement autorisé" })).toBeInTheDocument();

    const menu = within(screen.getByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(menu.getByRole("button", { name: "Comptes et sécurité" }));
    fireEvent.click(menu.getByRole("link", { name: "Journal d’audit" }));
    expect(await screen.findByRole("row", { name: /Statut d’une entrée modifié.*DEPLACEMENT/ })).toBeInTheDocument();
  });

  it("masque le sous-menu Administration et protège ses pages pour la Direction", async () => {
    renderApp("/parametres");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Accès interdit" })).toBeInTheDocument();
    const menu = within(screen.getByRole("navigation", { name: "Navigation principale" }));
    expect(menu.queryByRole("button", { name: "Administration" })).not.toBeInTheDocument();
  });
});

describe("numérotation et feature flags sur mocks", () => {
  it("configure une séquence, simule un identifiant et garde ce numéro réservé après remise à zéro", async () => {
    renderApp("/");
    await signIn();
    const menu = within(await screen.findByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(menu.getByRole("button", { name: "Administration" }));
    fireEvent.click(menu.getByRole("link", { name: "Numérotation automatique" }));
    await screen.findByRole("table", { name: "Séquences d’identifiants" });
    fireEvent.click(screen.getByRole("button", { name: "Nouvelle séquence" }));
    const form = within(await screen.findByRole("dialog", { name: "Nouvelle séquence" }));
    fillForm(form, { "Nom de la séquence": "Dossier de stage", "Préfixe": "STG", "Format du numéro": "{PREFIX}-{0000}" });
    fireEvent.click(form.getByRole("button", { name: "Créer la séquence" }));
    expect(await form.findByRole("alert")).toHaveTextContent("cycle annuel");
    fillForm(form, { "Réinitialisation": "monthly", "Format du numéro": "{PREFIX}-{YYYY}{MM}-{0000}" });
    fireEvent.click(form.getByRole("button", { name: "Créer la séquence" }));
    expect(await screen.findByText("Séquence créée.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mensuelle" }));
    expect(screen.queryByRole("row", { name: /Matricule étudiant/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Simuler Dossier de stage" }));
    const simulation = within(await screen.findByRole("dialog", { name: "Simuler un identifiant ?" }));
    fireEvent.click(simulation.getByRole("button", { name: "Lancer la simulation" }));
    expect(await screen.findByText(/Identifiant simulé : STG-\d{6}-0001/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Réinitialiser Dossier de stage" }));
    const reset = within(await screen.findByRole("dialog", { name: "Réinitialiser le compteur ?" }));
    fireEvent.click(reset.getByRole("button", { name: "Confirmer la réinitialisation" }));
    expect(await screen.findByText("Compteur réinitialisé.")).toBeInTheDocument();
    const row = within(screen.getByRole("row", { name: /Dossier de stage/ }));
    expect(row.getByText("0")).toBeInTheDocument();
    expect(row.getByText(/STG-\d{6}-0002/)).toBeInTheDocument();
  });

  it("autorise une même clé dans deux environnements et persiste le changement d’état de staging seul", async () => {
    const app = renderApp("/feature-flags");
    await signIn();
    await screen.findByRole("heading", { name: "Feature flags" });
    fireEvent.click(screen.getByRole("button", { name: "Nouveau flag" }));
    const form = within(await screen.findByRole("dialog", { name: "Nouveau flag" }));
    fillForm(form, { "Nom de la fonctionnalité": "Notifications campus", "Clé technique": "notification.sms", "Cible": "beta" });
    fireEvent.click(form.getByRole("button", { name: "Créer le flag" }));
    expect(await form.findByRole("alert")).toHaveTextContent("Cette clé existe déjà dans cet environnement.");
    fillForm(form, { "Environnement": "production" });
    fireEvent.click(form.getByRole("button", { name: "Créer le flag" }));
    expect(await screen.findByText("Flag créé.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Staging" }));
    expect(screen.queryByRole("row", { name: /Notifications campus/ })).not.toBeInTheDocument();
    const sms = screen.getByRole("switch", { name: "État de Notifications SMS · Staging" });
    expect(sms).not.toBeChecked();
    fireEvent.click(sms);
    expect(await screen.findByText("Flag activé.")).toBeInTheDocument();

    app.unmount();
    renderApp("/feature-flags");
    expect(await screen.findByRole("switch", { name: "État de Notifications SMS · Staging" })).toBeChecked();
    expect(screen.getByRole("switch", { name: "État de Notifications campus · Production" })).not.toBeChecked();
  });
});

describe("jobs, intégrations et maintenance sur mocks", () => {
  it("relance la sauvegarde en échec et retrouve le point de restauration dans Maintenance", async () => {
    renderApp("/");
    await signIn();
    const menu = within(await screen.findByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(menu.getByRole("button", { name: "Administration" }));
    fireEvent.click(menu.getByRole("link", { name: "Jobs et intégrations" }));
    expect(await screen.findByRole("heading", { name: "1 incident" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Relancer la sauvegarde" }));
    const execution = within(await screen.findByRole("dialog", { name: "Exécuter une tâche" }));
    expect(execution.getByLabelText("Tâche à exécuter")).toHaveValue("backup");
    fireEvent.click(execution.getByRole("button", { name: "Lancer la simulation" }));
    const confirmation = await screen.findByText(/Point de restauration simulé bkp-.* créé/);
    const backupId = confirmation.textContent?.match(/bkp-[a-f\d]{8}/)?.[0] ?? "";
    expect(backupId).not.toBe("");
    expect(screen.getByRole("heading", { name: "Aucun incident" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tester Connecteur ENT" }));
    expect(await screen.findByText(/Connecteur ENT dégradé/)).toBeInTheDocument();
    fireEvent.click(menu.getByRole("button", { name: "Administration" }));
    fireEvent.click(menu.getByRole("link", { name: "Maintenance et sauvegardes" }));
    const table = within(await screen.findByRole("table", { name: "Historique des sauvegardes" }));
    const backup = within(table.getByRole("row", { name: new RegExp(backupId) }));
    fireEvent.click(backup.getByRole("button", { name: "Tester la restauration " + backupId }));
    const restore = within(await screen.findByRole("dialog", { name: "Tester la restauration" }));
    fireEvent.click(restore.getByRole("button", { name: "Lancer le test de restauration" }));
    expect(await backup.findByText("Restauration testée")).toBeInTheDocument();
  });

  it("conserve le mode maintenance et le nettoyage simulés après rechargement", async () => {
    const app = renderApp("/maintenance");
    await signIn();
    fireEvent.click(await screen.findByRole("switch", { name: "Mode maintenance" }));
    const activation = within(await screen.findByRole("dialog", { name: "Activer le mode maintenance ?" }));
    fillForm(activation, { "Message de maintenance": "Intervention de démonstration en cours." });
    fireEvent.click(activation.getByRole("button", { name: "Activer" }));
    expect(await screen.findByText("Mode maintenance simulé activé.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Vider le cache système" }));
    const cleanup = within(await screen.findByRole("dialog", { name: "Cache système" }));
    fireEvent.click(cleanup.getByRole("button", { name: "Confirmer le nettoyage" }));
    expect(await screen.findByText(/libérés dans la simulation/)).toBeInTheDocument();

    app.unmount();
    renderApp("/maintenance");
    expect(await screen.findByRole("switch", { name: "Mode maintenance" })).toBeChecked();
    expect(screen.getByText("Intervention de démonstration en cours.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Vider le cache système" })).toBeDisabled();
  });
});

describe("workflows et rétention sur mocks", () => {
  it("ouvre le circuit, enregistre une transition et la conserve après duplication d’une étape", async () => {
    renderApp("/");
    await signIn();
    const menu = within(await screen.findByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(menu.getByRole("button", { name: "Administration" }));
    fireEvent.click(menu.getByRole("link", { name: "Workflows" }));
    expect(await screen.findByRole("heading", { name: "Workflows et circuits de validation" })).toBeInTheDocument();
    fillForm(within(screen.getByRole("main")), { "Libellé de l’étape": "Vérification du dossier", "Vers Validé": "Approuver le dossier" });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer l’étape" }));
    expect(await screen.findByText("Étape enregistrée.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dupliquer l’étape" }));
    expect(await screen.findByText("Étape dupliquée.")).toBeInTheDocument();
    expect(screen.getByLabelText("Libellé de l’étape")).toHaveValue("Vérification du dossier (copie)");
    expect(screen.getByLabelText("Vers Validé")).toHaveValue("Approuver le dossier");
    expect(screen.getByText("Poursuivre la vérification", { exact: false })).toBeInTheDocument();
  });

  it("crée une règle de suppression simulée et conserve son résultat après rechargement", async () => {
    const app = renderApp("/retention");
    await signIn();
    fireEvent.click(await screen.findByRole("button", { name: "Nouvelle règle" }));
    const form = within(await screen.findByRole("dialog", { name: "Nouvelle règle" }));
    fillForm(form, { "Type de données": "Exports de test", "Durée de conservation": "30", "Unité de durée": "day", "Action à l’échéance": "delete" });
    expect(form.getByText("Approbation obligatoire avant toute suppression.")).toBeInTheDocument();
    fireEvent.click(form.getByRole("button", { name: "Créer la règle" }));
    expect(await screen.findByText("Règle créée.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Simuler Exports de test" }));
    const dialog = within(await screen.findByRole("dialog", { name: "Simuler la règle" }));
    fireEvent.click(dialog.getByRole("button", { name: "Lancer la simulation" }));
    expect(await dialog.findByText(/éléments fictifs arrivés à échéance/)).toBeInTheDocument();
    fireEvent.click(dialog.getByRole("button", { name: "Terminer" }));

    app.unmount();
    renderApp("/retention");
    const row = await screen.findByRole("row", { name: /Exports de test.*30 jours.*Après approbation/ });
    expect(row).toHaveTextContent(/éléments à échéance/);
  });
});

describe("liste et fiche étudiant sur mocks", () => {
  it("combine la recherche et les filtres, puis retrouve la sélection au retour de la fiche", async () => {
    renderApp("/");
    await signIn();
    const nav = within(await screen.findByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(nav.getByRole("button", { name: "Scolarité" }));
    fireEvent.click(nav.getByRole("link", { name: "Étudiants" }));
    await screen.findByRole("table", { name: "Liste des étudiants" });
    fireEvent.click(screen.getByRole("button", { name: "Page suivante" }));
    expect(await screen.findByRole("row", { name: /Nora Martin/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Droit" }));
    fillForm(within(screen.getByRole("main")), { "Statut d’inscription": "active" });
    fireEvent.change(screen.getByRole("searchbox", { name: "Rechercher un étudiant" }), { target: { value: "lea" } });
    expect(screen.queryByRole("row", { name: /Antoine Lefèvre/ })).not.toBeInTheDocument();
    fireEvent.click(await screen.findByRole("link", { name: "Voir la fiche de Léa Moreau" }));
    expect(await screen.findByRole("heading", { name: "Léa Moreau" })).toBeInTheDocument();
    const overview = screen.getByRole("tab", { name: "Vue d’ensemble" });
    fireEvent.keyDown(overview, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Inscriptions" })).toHaveFocus();
    expect(screen.getByRole("table", { name: "Historique des inscriptions de l’étudiant" })).toHaveTextContent("2025–2026");
    fireEvent.click(screen.getByRole("tab", { name: "Documents administratifs" }));
    const panel = within(screen.getByRole("tabpanel", { name: "Documents administratifs" }));
    fireEvent.click(panel.getByRole("button", { name: "Consulter attestation de scolarité" }));
    const document = within(await screen.findByRole("dialog", { name: "Attestation de scolarité" }));
    expect(document.getByText("Document simulé")).toBeInTheDocument();
    fireEvent.click(document.getByRole("button", { name: "Fermer" }));
    const breadcrumbs = within(screen.getByRole("navigation", { name: "Fil d’Ariane" }));
    fireEvent.click(breadcrumbs.getByRole("link", { name: "Étudiants" }));
    expect(await screen.findByRole("searchbox", { name: "Rechercher un étudiant" })).toHaveValue("lea");
    expect(screen.getByRole("button", { name: "Droit" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByLabelText("Statut d’inscription")).toHaveValue("active");
  });

  it("permet à la Direction de consulter un dossier en attente depuis son adresse", async () => {
    renderApp("/etudiants/ETU-2502015");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Marc Delcourt" })).toBeInTheDocument();
    expect(screen.getByText("Admis")).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Indicateurs du dossier étudiant" })).getByText("En attente")).toBeInTheDocument();
    expect(screen.getByRole("tabpanel", { name: "Vue d’ensemble" })).toHaveTextContent("Aucune note disponible");
  });
});

describe("inscription annuelle et historique sur mocks", () => {
  it("complète un dossier en attente, vérifie la capacité et retrouve l’inscription dans son historique", async () => {
    const app = renderApp("/etudiants/ETU-2502015");
    await signIn();
    fireEvent.click(await screen.findByRole("link", { name: "Inscription annuelle" }));
    expect(await screen.findByLabelText("Étudiant")).toHaveValue("ETU-2502015");
    expect(screen.getByLabelText("Année universitaire")).toHaveValue("2026–2027");
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    expect(screen.getByLabelText("Formation")).toHaveValue("sciences");
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    expect(screen.getByRole("button", { name: /TD-03.*Complet/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /TD-02.*12 places/ }));
    expect(screen.getByText("12 / 20 places libres")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Continuer vers la validation" }));
    fireEvent.click(screen.getByRole("button", { name: "Valider l’inscription" }));
    expect(await screen.findByRole("heading", { name: "Inscription annuelle validée" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Voir l’historique académique" }));
    expect(await screen.findByRole("heading", { name: "Inscription en L1" })).toBeInTheDocument();
    expect(screen.getByText(/Groupe TD-02/)).toBeInTheDocument();

    app.unmount();
    renderApp("/inscriptions-annuelles?etudiant=ETU-2502015");
    const year = await screen.findByLabelText("Année universitaire");
    fireEvent.change(year, { target: { value: "2026–2027" } });
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Une inscription existe déjà pour cette année.");
  });

  it("filtre l’historique en lecture seule et garde l’inscription réservée aux profils autorisés", async () => {
    renderApp("/historique-academique?etudiant=ETU-2401842");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Historique académique" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "2025–2026" }));
    expect(screen.queryByRole("heading", { name: "Réinscription en L3" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Voir le détail.*Validation de la L2/ }));
    const result = within(await screen.findByRole("dialog", { name: "Validation de la L2" }));
    expect(result.getByText("60 / 60")).toBeInTheDocument();
    fireEvent.click(result.getByRole("button", { name: "Fermer" }));
    const nav = within(screen.getByRole("navigation", { name: "Navigation principale" }));
    fireEvent.click(nav.getByRole("button", { name: "Scolarité" }));
    expect(nav.queryByRole("link", { name: "Inscription annuelle" })).not.toBeInTheDocument();
  });
});

describe("années universitaires et calendrier sur mocks", () => {
  it("planifie une année, protège ses dates et partage son statut avec l’inscription", async () => {
    const app = renderApp("/annees-universitaires/nouveau");
    await signIn();
    await screen.findByRole("heading", { name: "Nouvelle année universitaire" });
    fillForm(within(screen.getByRole("main")), { "Date de début": "2028-09-04", "Date de fin": "2029-07-20" });
    fireEvent.click(screen.getByRole("button", { name: "Créer l’année" }));
    await screen.findByRole("heading", { name: "Année universitaire 2028–2029" });
    fireEvent.click(screen.getByRole("button", { name: "Activer l’année" }));
    let dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "Confirmer" }));
    expect(dialog.getByRole("alert")).toHaveTextContent("Clôturez l’année en cours");
    fireEvent.click(dialog.getByRole("button", { name: "Annuler" }));
    fireEvent.click(screen.getByRole("link", { name: "Calendrier académique" }));
    fireEvent.click(await screen.findByRole("button", { name: "Ajouter au calendrier" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { "Intitulé": "Semestre 1", "Date de début": "2028-09-04", "Date de fin": "2029-08-01" });
    fireEvent.submit(dialog.getByRole("button", { name: "Enregistrer" }).closest("form")!);
    expect(dialog.getByRole("alert")).toHaveTextContent("à l’intérieur de l’année");
    fillForm(dialog, { "Date de fin": "2029-01-26" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    expect(await screen.findByRole("heading", { name: "Semestre 1" })).toBeInTheDocument();
    app.unmount();

    const calendar = renderApp("/annees-universitaires/2028–2029/calendrier");
    expect(await screen.findByRole("heading", { name: "Semestre 1" })).toBeInTheDocument();
    calendar.unmount();

    const current = renderApp("/annees-universitaires/2026–2027");
    fireEvent.click(await screen.findByRole("button", { name: "Clôturer l’année" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByText("Statut mis à jour · Clôturée")).toBeInTheDocument();
    current.unmount();

    renderApp("/inscriptions-annuelles");
    const year = await screen.findByLabelText("Année universitaire");
    expect(within(year).getByRole("option", { name: "2028–2029" })).toBeInTheDocument();
    expect(within(year).queryByRole("option", { name: "2026–2027" })).not.toBeInTheDocument();
  });

  it("permet à la Direction de consulter le calendrier et protège les routes de modification", async () => {
    const app = renderApp("/annees-universitaires/2026–2027/calendrier");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Calendrier académique" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ajouter au calendrier" })).not.toBeInTheDocument();
    app.unmount();
    renderApp("/annees-universitaires/nouveau");
    expect(await screen.findByRole("heading", { name: "Accès interdit" })).toBeInTheDocument();
  });
});

describe("évaluations et notes sur mocks", () => {
  it("contrôle le barème, prévisualise le CSV et historise une correction après verrouillage", async () => {
    renderApp("/evaluations/nouvelle?enseignement=COURS-0001");
    await signIn();
    await screen.findByRole("heading", { name: "Nouvelle évaluation" }, { timeout: 12000 });
    fillForm(within(screen.getByRole("main")), {
      Intitulé: "Analyse algorithmique", "Type d’évaluation": "DEVOIR", "Date de l’évaluation": "2026-10-05",
      "Barème maximal": "30", "Note de passage": "15", Coefficient: "2",
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer le brouillon" }));
    fireEvent.click(await screen.findByRole("button", { name: "Ouvrir la saisie" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    fireEvent.click(await screen.findByRole("link", { name: "Voir la feuille de notes" }));
    await screen.findByRole("heading", { name: "Feuille de notes · Analyse algorithmique" });
    const main = within(screen.getByRole("main"));
    fillForm(main, { "Note de Mialy Rajaona": "31" });
    fireEvent.click(main.getByRole("button", { name: "Enregistrer les notes" }));
    expect(await main.findByRole("alert")).toHaveTextContent("La note doit être comprise entre 0 et 30.");
    fireEvent.click(main.getByRole("button", { name: "Annuler les modifications" }));
    fireEvent.click(main.getByRole("button", { name: "Importer un CSV" }));
    const importer = within(await screen.findByRole("dialog"));
    const csv = "matricule;note;statut\nETU-2602121;15;\nETU-2602122;;absent\nINCONNU;12;\n";
    const file = new File([csv], "notes.csv", { type: "text/csv" });
    Object.defineProperty(file, "arrayBuffer", { value: async () => new TextEncoder().encode(csv).buffer });
    fireEvent.change(importer.getByLabelText("Fichier CSV"), { target: { files: [file] } });
    fireEvent.click(importer.getByRole("button", { name: "Prévisualiser le fichier" }));
    expect(await importer.findByText("Matricule absent de la feuille d’évaluation.")).toBeInTheDocument();
    fireEvent.click(importer.getByRole("button", { name: "Importer les lignes valides" }));
    expect(await main.findByText("2 ligne(s) traitée(s) · 1 rejet(s).")).toBeInTheDocument();
    for (const action of ["Soumettre à vérification", "Valider les notes", "Publier les notes", "Verrouiller les notes"]) {
      fireEvent.click(main.getByRole("button", { name: action }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    }
    expect(await main.findByText("Notes verrouillées.")).toBeInTheDocument();
    expect(main.queryByLabelText("Note de Mialy Rajaona")).not.toBeInTheDocument();
    expect(within(main.getByRole("row", { name: /Tiana Rakoto/ })).getByText("Absence non justifiée")).toBeInTheDocument();
    fireEvent.click(main.getByRole("button", { name: "Corriger la note de Mialy Rajaona" }));
    const dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { "Note de Mialy Rajaona": "18", "Motif de la correction": "Barème vérifié sur la copie" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer la correction" }));
    expect(await main.findByText(/15 \/ 30 → 18 \/ 30/)).toBeInTheDocument();
    fireEvent.click(main.getByRole("link", { name: "Mialy Rajaona" }));
    fireEvent.click(await screen.findByRole("tab", { name: "Relevé de notes" }));
    const published = within(await screen.findByRole("table", { name: "Notes d’évaluation publiées" }));
    expect(published.getByText("18 / 30")).toBeInTheDocument();
    expect(published.getByText("12 / 20")).toBeInTheDocument();
  }, 35000);

  it("laisse la Direction consulter l’évaluation en lecture seule", async () => {
    renderApp("/evaluations/EVAL-0001");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Algorithmique · Contrôle continu" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ouvrir la saisie" })).not.toBeInTheDocument();
  });
});

describe("résultats semestriels, jurys et bulletins sur mocks", () => {
  it("bloque un dossier incomplet, publie un bulletin et conserve son instantané après une correction", async () => {
    renderApp("/resultats");
    await signIn();
    fireEvent.click(await screen.findByRole("button", { name: "Préparer la délibération" }, { timeout: 12000 }));
    expect(await screen.findByRole("heading", { name: "Délibération du jury" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Valider le jury" })).toBeDisabled();

    const draft = mockEvaluations.list()[0];
    const entered = mockEvaluations.transition(draft.id, draft.revision, "entry", "demo");
    const scored = mockEvaluations.saveGrades(entered.id, entered.revision, entered.rows.map(({ studentId }) => ({
      studentId, rawScore: studentId === "ETU-2602121" ? 14 : 9, status: "scored", comment: "",
    })), "demo");
    const reviewed = mockEvaluations.transition(scored.id, scored.revision, "review", "demo");
    const validated = mockEvaluations.transition(reviewed.id, reviewed.revision, "validated", "demo");
    const published = mockEvaluations.transition(validated.id, validated.revision, "published", "demo");

    async function confirm(action: string, values?: Record<string, string>) {
      fireEvent.click(await screen.findByRole("button", { name: action }));
      const dialog = within(await screen.findByRole("dialog"));
      if (values) fillForm(dialog, values);
      fireEvent.click(dialog.getByRole("button", { name: "Confirmer" }));
    }

    await confirm("Recalculer les résultats");
    const table = within(await screen.findByRole("table", { name: "Décisions du jury par étudiant" }));
    expect(within(table.getByRole("row", { name: /Mialy Rajaona/ })).getByText("14 / 20")).toBeInTheDocument();
    expect(within(table.getByRole("row", { name: /Tiana Rakoto/ })).getByText("Rattrapage")).toBeInTheDocument();
    await confirm("Valider le jury", { "Membres du jury": "Claire Moreau, Julien Lefèvre" });
    await confirm("Publier les résultats");
    fireEvent.click(await screen.findByRole("link", { name: "Voir les bulletins" }));
    await confirm("Générer les bulletins");
    fireEvent.click(await screen.findByRole("link", { name: "Mialy Rajaona" }));
    expect(await screen.findByRole("heading", { name: "Bulletin de Mialy Rajaona" })).toBeInTheDocument();
    expect(publishedReports("ETU-2602121")).toHaveLength(0);
    await confirm("Valider le bulletin");
    await confirm("Publier le bulletin");
    expect(await screen.findByText("Bulletin publié.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Relevé de notes" }));
    expect(await screen.findByRole("heading", { name: "Relevé de notes de Mialy Rajaona" })).toBeInTheDocument();

    mockEvaluations.correct(published.id, published.revision, { studentId: "ETU-2602121", rawScore: 16, status: "scored", comment: "" }, "Copie vérifiée", "demo");
    const initial = mockResults.list().juries[0];
    const revision = mockResults.prepare(initial.scope.id, initial.rule, "demo", "Correction de la copie", initial);
    expect(revision.version).toBe(2);
    expect(revision.rows.find(({ studentId }) => studentId === "ETU-2602121")?.average).toBe(16);
    expect(publishedReports("ETU-2602121")[0].result.average).toBe(14);
  }, 35000);
});

describe("organisation des examens sur mocks", () => {
  it("prépare une épreuve, bloque une salle fermée et publie une convocation assignée", async () => {
    renderApp("/examens/sessions/SESSION-S1");
    await signIn();
    async function confirm(action: string, values?: Record<string, string>) {
      fireEvent.click(await screen.findByRole("button", { name: action }, { timeout: 12000 }));
      const dialog = within(await screen.findByRole("dialog"));
      if (values) fillForm(dialog, values);
      fireEvent.click(dialog.getByRole("button", { name: "Confirmer" }));
      return dialog;
    }
    await confirm("Planifier la session");
    await confirm("Ouvrir la session");
    fireEvent.click(await screen.findByRole("link", { name: "Examens du premier semestre" }));
    fireEvent.click(await screen.findByRole("button", { name: "Nouvelle épreuve" }));
    const editor = within(await screen.findByRole("dialog", { name: "Nouvelle épreuve" }));
    fillForm(editor, { Intitulé: "Examen d’algorithmique", Enseignement: "COURS-0001" });
    fireEvent.click(editor.getByRole("button", { name: "Enregistrer" }));
    expect(await screen.findByRole("heading", { name: "Examen d’algorithmique" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Candidats" }));
    await confirm("Charger les inscrits");
    expect(await screen.findByText("2 candidats éligibles")).toBeInTheDocument();
    await confirm("Valider la liste");
    fireEvent.click(screen.getByRole("tab", { name: "Salles et surveillance" }));
    fireEvent.click(screen.getByRole("button", { name: "Ajouter une salle" }));
    const room = within(await screen.findByRole("dialog"));
    fillForm(room, { Salle: "AMP-A" });
    fireEvent.click(room.getByRole("checkbox", { name: "Marc Laurent" }));
    fireEvent.click(room.getByRole("button", { name: "Enregistrer" }));
    await confirm("Placer les candidats");
    fireEvent.click(screen.getByRole("tab", { name: "Planification" }));
    const closed = mockSchedule.saveClosure({ roomId: "AMP-A", date: "2027-01-18", start: "08:00", end: "10:00", reason: "Travaux" }, "demo").closures[0];
    const validation = await confirm("Valider l’épreuve");
    expect(await validation.findByRole("alert")).toHaveTextContent("Salle fermée · Amphi A");
    mockSchedule.removeClosure(closed.id, "demo");
    fireEvent.click(validation.getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByText("Prête · V1")).toBeInTheDocument();
    await confirm("Publier l’épreuve");
    fireEvent.click(screen.getByRole("tab", { name: "Convocations" }));
    await confirm("Générer les convocations");
    await confirm("Publier les convocations");
    fireEvent.click(await screen.findByRole("link", { name: "Mialy Rajaona" }));
    expect(await screen.findByRole("heading", { name: "Convocation de Mialy Rajaona" })).toBeInTheDocument();
    expect(screen.getByText("Publiée · V1")).toBeInTheDocument();
    expect(screen.getByText("Amphi A · Campus central · Bâtiment A")).toBeInTheDocument();
    const [paper] = mockExams.list().papers;
    const reopened = mockExams.transitionPaper(paper.id, paper.revision, "draft", "demo", "Reporter l’épreuve");
    expect(reopened.version).toBe(2);
    expect(reopened.notices.every(({ status }) => status === "cancelled")).toBe(true);
  }, 45000);

  it("publie sans convocation en mode désactivé et réserve le public de l’épreuve publiée", () => {
    const original = mockExams.list().sessions[0];
    const session = mockExams.saveSession({ ...original, noticePolicy: "disabled" }, "demo", original);
    const planned = mockExams.transitionSession(session.id, session.revision, "planned", "demo");
    mockExams.transitionSession(planned.id, planned.revision, "open", "demo");
    const exam = mockExams.list().exams[0];
    function preparePaper(label: string, roomId: string, proctorId: string) {
      const paper = mockExams.savePaper(exam.id, { label, offerId: "COURS-0001", targetKey: "", evaluationId: "",
        date: "2027-01-18", start: "08:00", end: "10:00", instructions: "" }, "demo");
      const candidates = mockExams.loadCandidates(paper.id, paper.revision, "demo");
      const roster = mockExams.validateRoster(paper.id, candidates.revision, "demo");
      const rooms = mockExams.saveRooms(paper.id, roster.revision, [{ roomId, seats: 2, proctorIds: [proctorId] }], "demo");
      return mockExams.place(paper.id, rooms.revision, "demo");
    }
    const first = preparePaper("Examen A", "AMP-A", "ENS-0001");
    const ready = mockExams.transitionPaper(first.id, first.revision, "ready", "demo");
    const published = mockExams.transitionPaper(ready.id, ready.revision, "published", "demo");
    expect(published.notices).toHaveLength(0);
    expect(() => mockExams.generateNotices(published.id, published.revision, "demo")).toThrow("Les convocations sont désactivées");
    const second = preparePaper("Examen B", "B204", "ENS-0002");
    expect(() => mockExams.transitionPaper(second.id, second.revision, "ready", "demo")).toThrow("Candidats déjà attendus · Examen A");
  });

  it("valide l’émargement, traite un incident et transmet des copies anonymisées à la feuille de notes", async () => {
    const session = mockExams.list().sessions[0];
    const planned = mockExams.transitionSession(session.id, session.revision, "planned", "demo");
    const opened = mockExams.transitionSession(planned.id, planned.revision, "open", "demo");
    const evaluation = mockEvaluations.create({
      title: "Examen final d’algorithmique", description: "", offerId: "COURS-0001", activityId: "", targetKey: "",
      type: "EXAMEN", date: "2027-01-18", maxScore: 30, passingScore: 15, coefficient: 2,
    }, "demo");
    const paper = mockExams.savePaper("EXAM-S1", {
      label: "Épreuve finale d’algorithmique", offerId: "COURS-0001", targetKey: "", evaluationId: evaluation.id,
      date: "2027-01-18", start: "08:00", end: "10:00", instructions: "",
    }, "demo");
    const candidates = mockExams.loadCandidates(paper.id, paper.revision, "demo");
    const roster = mockExams.validateRoster(paper.id, candidates.revision, "demo");
    const rooms = mockExams.saveRooms(paper.id, roster.revision, [{ roomId: "AMP-A", seats: 2, proctorIds: ["ENS-0001"] }], "demo");
    const placed = mockExams.place(paper.id, rooms.revision, "demo");
    const ready = mockExams.transitionPaper(paper.id, placed.revision, "ready", "demo");
    mockExams.transitionPaper(paper.id, ready.revision, "published", "demo");
    const running = mockExams.transitionSession(session.id, opened.revision, "running", "demo");
    expect(() => mockExams.transitionSession(session.id, running.revision, "ended", "demo")).toThrow("Validez l’émargement");

    renderApp("/examens/epreuves/" + paper.id + "/emargement");
    await signIn();
    async function submitDialog(action: string, values: Record<string, string> = {}, submit = "Confirmer") {
      fireEvent.click(await screen.findByRole("button", { name: action }, { timeout: 12000 }));
      const dialog = within(await screen.findByRole("dialog"));
      fillForm(dialog, values);
      fireEvent.click(dialog.getByRole("button", { name: submit }));
    }
    fireEvent.click(await screen.findByRole("button", { name: "Ouvrir l’appel" }));
    fillForm(within(screen.getByRole("main")), { "Présence de Mialy Rajaona": "present", "Présence de Tiana Rakoto": "absent" });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les présences" }));
    await submitDialog("Clôturer l’appel");
    await submitDialog("Valider l’appel");
    fireEvent.click(await screen.findByRole("link", { name: paper.label }));

    fireEvent.click(await screen.findByRole("tab", { name: "Incidents" }));
    await submitDialog("Déclarer un incident", { "Type d’incident": "technical", "Faits et mesures immédiates": "Sujet réimprimé avant le début." }, "Enregistrer");
    await submitDialog("Consulter", { Décision: "none", "Motif de la décision": "Tous les candidats ont reçu le même sujet." }, "Enregistrer");
    expect(screen.getByText("Aucune suite")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Copies" }));
    await submitDialog("Préparer les copies", { Correcteur: "ENS-0001" }, "Enregistrer");
    await submitDialog("Réception de Mialy Rajaona", {}, "Enregistrer");
    await submitDialog("Réception de Tiana Rakoto", { "Statut de la copie": "missing", Observation: "Candidat absent." }, "Enregistrer");
    const collection = mockExams.paperDetails(paper.id).paper.collection!;
    const first = collection.copies.find(({ studentId }) => studentId === "ETU-2602121")!;
    const second = collection.copies.find(({ studentId }) => studentId === "ETU-2602122")!;

    fireEvent.click(screen.getByRole("tab", { name: "Corrections" }));
    const table = within(await screen.findByRole("table", { name: "Copies à corriger" }));
    expect(table.queryByText("Mialy Rajaona")).not.toBeInTheDocument();
    await submitDialog("Corriger " + first.code, { "Note sur 30": "21" }, "Enregistrer");
    await submitDialog("Corriger " + second.code, { "Motif du résultat": "Absence relevée à l’émargement." }, "Enregistrer");
    await submitDialog("Valider les corrections");
    await submitDialog("Transmettre à la feuille de notes");

    const ended = mockExams.transitionSession(session.id, running.revision, "ended", "demo");
    expect(mockExams.transitionSession(session.id, ended.revision, "validated", "demo").status).toBe("validated");
    fireEvent.click(await screen.findByRole("link", { name: "Ouvrir la feuille de notes" }));
    expect(await screen.findByRole("heading", { name: "Feuille de notes · " + evaluation.title })).toBeInTheDocument();
    const transferred = mockEvaluations.list().find(({ id }) => id === evaluation.id)!;
    expect(transferred.status).toBe("entry");
    expect(transferred.rows).toEqual(expect.arrayContaining([
      expect.objectContaining({ studentId: first.studentId, rawScore: 21, normalizedScore: 14 }),
      expect.objectContaining({ studentId: second.studentId, status: "absent", rawScore: null }),
    ]));
  }, 50000);
});

describe("scolarité financière sur mocks", () => {
  it("génère les bons dossiers, bloque les doublons et active un échéancier dont la somme égale la charge", async () => {
    renderApp("/finance/charges?tarif=TAR-SCO-V1");
    await signIn();
    const generation = within(await screen.findByRole("dialog", { name: "Générer des charges" }, { timeout: 12000 }));
    fillForm(generation, { "Date de référence": "2026-09-10", "Date d’échéance": "2026-10-10" });
    fireEvent.click(generation.getByRole("button", { name: "Prévisualiser les charges" }));
    expect(await generation.findByRole("checkbox", { name: "Inclure Mialy Rajaona" })).toBeChecked();
    expect(generation.getByRole("checkbox", { name: "Inclure Tiana Rakoto" })).toBeChecked();
    expect(generation.queryByRole("checkbox", { name: "Inclure Marc Delcourt" })).not.toBeInTheDocument();
    fireEvent.click(generation.getByRole("button", { name: "Générer 2 charge(s)" }));
    expect(await screen.findByText("2 charge(s) générée(s).")).toBeInTheDocument();
    const selection = { tariffId: "TAR-SCO-V1", referenceDate: "2026-09-10", dueDate: "2026-10-10", quantity: 1 };
    expect(mockFinance.preview(selection).rows.every(({ reason }) => reason.includes("déjà générée"))).toBe(true);
    expect(() => mockFinance.generate(selection, 1, ["ETU-2602121"], "demo")).toThrow("Actualisez l’aperçu");

    fireEvent.click(screen.getByRole("link", { name: "CHG-00001" }));
    fireEvent.click(await screen.findByRole("button", { name: "Activer la charge" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    fireEvent.click(await screen.findByRole("link", { name: "Préparer un échéancier" }));
    const schedule = within(await screen.findByRole("dialog", { name: "Préparer un échéancier" }));
    fillForm(schedule, { "Montant 2": "10,25" });
    fireEvent.click(schedule.getByRole("button", { name: "Enregistrer" }));
    expect(await schedule.findByRole("alert")).toHaveTextContent("Le total des échéances doit correspondre");
    fireEvent.click(schedule.getByRole("button", { name: "Répartir le montant à parts égales" }));
    fireEvent.click(schedule.getByRole("button", { name: "Enregistrer" }));
    fireEvent.click(await screen.findByRole("button", { name: "Activer l’échéancier" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByText("Échéancier activé.")).toBeInTheDocument();
    const [active] = mockFinance.list().schedules;
    expect(active.installments.map(({ amountMinor }) => amountMinor)).toEqual([40000000, 40000000, 40000000]);
    expect(active.status).toBe("active");
  }, 40000);

  it("conserve le montant historique lors d’un changement de version du tarif", () => {
    const original = mockFinance.list().tariffs[0];
    const input = { tariffId: original.id, referenceDate: "2026-09-10", dueDate: "2026-10-10", quantity: 1 };
    const [charge] = mockFinance.generate(input, original.revision, ["ETU-2602121"], "demo", true);
    const revision = mockFinance.saveTariff({ ...original, start: "2026-11-01", amountMinor: 130000000 }, "demo", undefined, original);
    mockFinance.transitionTariff(revision.id, revision.revision, "active", "demo");
    expect(mockFinance.list().charges[0]).toMatchObject({ id: charge.id, unitMinor: 120000000, tariffVersion: 1 });
    expect(() => mockFinance.preview({ ...input, referenceDate: "2026-11-10", dueDate: "2026-12-10" })).toThrow("Vérifiez la date de référence");
    const next = mockFinance.preview({ ...input, tariffId: revision.id, referenceDate: "2026-11-10", dueDate: "2026-12-10" });
    expect(next.rows.find(({ studentId }) => studentId === "ETU-2602121")?.reason).toContain("déjà générée");
    expect(next.rows.find(({ studentId }) => studentId === "ETU-2602122")?.reason).toBe("");
  });
});

describe("factures, encaissements et reçus sur mocks", () => {
  function activeCharge() {
    return mockFinance.generate({ tariffId: "TAR-SCO-V1", referenceDate: "2026-09-10", dueDate: "2026-10-10", quantity: 1 },
      1, ["ETU-2602121"], "demo", true)[0];
  }

  it("émet une facture, affecte un paiement partiel à deux échéances et produit un reçu numéroté", async () => {
    const charge = activeCharge();
    const schedule = mockFinance.saveSchedule(charge.id, [
      { dueDate: "2026-10-10", amountMinor: 40000000 }, { dueDate: "2026-11-10", amountMinor: 40000000 },
      { dueDate: "2026-12-10", amountMinor: 40000000 },
    ], "demo");
    mockFinance.changeSchedule(schedule.id, schedule.revision, "active", "demo");
    renderApp("/finance/factures");
    await signIn();
    fireEvent.click(await screen.findByRole("button", { name: "Nouvelle facture" }, { timeout: 12000 }));
    const invoice = within(await screen.findByRole("dialog"));
    fillForm(invoice, { "Dossier à facturer": "ETU-2602121|2026–2027|MGA", "Date limite de paiement": "2027-01-10" });
    fireEvent.click(invoice.getByRole("button", { name: "Enregistrer" }));
    fireEvent.click(await screen.findByRole("button", { name: "Émettre la facture" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByRole("heading", { name: /^FAC-/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Enregistrer un paiement" }));
    expect(await screen.findByRole("heading", { name: "Enregistrer un paiement" })).toBeInTheDocument();
    fillForm(within(screen.getByRole("main")), { "Montant versé": "600000", "Date du paiement": "2026-10-10", "Mode de paiement": "transfer",
      "Référence externe": "VIR-TEST-01" });
    fireEvent.click(screen.getByRole("button", { name: "Affecter aux charges les plus anciennes" }));
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer le paiement" }));
    expect(await screen.findByRole("heading", { name: /^PAY-/ })).toBeInTheDocument();
    expect(mockFinance.list().charges[0].paidMinor).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Valider le paiement" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    expect(mockFinance.list().charges[0].paidMinor).toBe(60000000);
    expect(mockFinance.list().schedules[0].installments.map(({ paidMinor }) => paidMinor)).toEqual([40000000, 20000000, 0]);
    fireEvent.click(screen.getByRole("button", { name: "Émettre un reçu" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByRole("heading", { name: /^REC-/ })).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Lignes du reçu" })).toHaveTextContent(charge.code);
  }, 40000);

  it("retire d’abord le crédit lors d’un remboursement et restitue les soldes lors d’une annulation", () => {
    const charge = activeCharge();
    const input = { studentId: charge.studentId, currency: charge.currency, amount: 50000000, method: "cash" as const, date: "2026-10-10",
      notes: "", externalReference: "", allocations: [{ chargeId: charge.id, amount: 40000000 }] };
    const recorded = mockPayments.record(input, "demo");
    const validated = mockPayments.validate(recorded.id, recorded.revision, "demo");
    const refund = mockPayments.requestRefund(validated.id, validated.revision, 15000000, "cash", "Montant versé excédentaire", "demo");
    const approved = mockPayments.changeRefund(refund.id, refund.revision, "approved", "demo");
    mockPayments.changeRefund(approved.id, approved.revision, "processed", "demo");
    const refunded = mockFinance.list().payments[0];
    expect(refunded.status).toBe("partialRefund");
    expect(refunded.creditRefunded).toBe(10000000);
    expect(refunded.allocations[0].refunded).toBe(5000000);
    expect(mockFinance.list().charges[0].paidMinor).toBe(35000000);
    expect(() => mockPayments.stop(refunded.id, refunded.revision, "cancelled", "Erreur", "demo")).toThrow();

    const another = mockPayments.record(input, "demo");
    const posted = mockPayments.validate(another.id, another.revision, "demo");
    const receipt = mockPayments.issueReceipt(posted.id, posted.revision, "demo");
    mockPayments.stop(posted.id, posted.revision + 1, "cancelled", "Encaissement saisi en double", "demo");
    expect(mockFinance.list().charges[0].paidMinor).toBe(35000000);
    expect(mockFinance.list().receipts[0].id).toBe(receipt.id);
  });
});

describe("remises, pénalités et caisse sur mocks", () => {
  it("approuve une remise et applique une pénalité plafonnée en maintenant le total échelonné", async () => {
    const [charge] = mockFinance.generate({ tariffId: "TAR-SCO-V1", referenceDate: "2026-09-10", dueDate: "2026-10-10", quantity: 1 },
      1, ["ETU-2602121"], "demo", true);
    const schedule = mockFinance.saveSchedule(charge.id, [
      { dueDate: "2026-10-10", amountMinor: 40000000 }, { dueDate: "2026-11-10", amountMinor: 40000000 },
      { dueDate: "2026-12-10", amountMinor: 40000000 },
    ], "demo");
    mockFinance.changeSchedule(schedule.id, schedule.revision, "active", "demo");
    renderApp("/finance/remises?charge=" + charge.id);
    await signIn();
    fireEvent.click(await screen.findByRole("button", { name: "Demander une remise" }, { timeout: 12000 }));
    const request = within(await screen.findByRole("dialog"));
    fillForm(request, { Calcul: "rate", Pourcentage: "10", Motif: "Aide de scolarité" });
    fireEvent.click(request.getByRole("button", { name: "Enregistrer" }));
    expect(mockFinance.list().charges[0].discountMinor).toBe(0);
    fireEvent.click(await screen.findByRole("button", { name: "Approuver" }));
    const approval = within(await screen.findByRole("dialog"));
    fillForm(approval, { "Motif de la décision": "Dossier validé" });
    fireEvent.click(approval.getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByText("Remise approuvée. Les montants dus ont été mis à jour.")).toBeInTheDocument();

    const rule = mockAdjustments.saveRule({ code: "RETARD", name: "Retard journalier", kind: "daily", currency: "MGA",
      value: 200000, cap: 800000, grace: 5, start: "2026-10-01", end: "2027-07-23" }, "demo");
    expect(mockAdjustments.preview(charge.id, rule.id, "2026-10-15").amount).toBe(0);
    expect(mockAdjustments.preview(charge.id, rule.id, "2026-10-20").amount).toBe(800000);
    mockAdjustments.apply(charge.id, rule.id, "2026-10-20", 800000, "demo");
    const data = mockFinance.list();
    expect(data.charges[0]).toMatchObject({ discountMinor: 12000000, penaltyMinor: 800000 });
    expect(data.schedules[0].installments.map(({ amountMinor }) => amountMinor)).toEqual([40800000, 40000000, 28000000]);
    expect(mockAdjustments.preview(charge.id, rule.id, "2026-10-21").amount).toBe(0);
  }, 35000);

  it("rattache les espèces à la caisse et impose une justification de l’écart", async () => {
    renderApp("/finance/caisse");
    await signIn();
    fireEvent.click(await screen.findByRole("button", { name: "Ouvrir une caisse" }, { timeout: 12000 }));
    const opening = within(await screen.findByRole("dialog"));
    fillForm(opening, { "Fonds d’ouverture": "20000" });
    fireEvent.click(opening.getByRole("button", { name: "Enregistrer" }));
    expect(await screen.findByRole("heading", { name: "Caisse · MGA" })).toBeInTheDocument();
    const payment = mockPayments.record({ studentId: "ETU-2602121", currency: "MGA", amount: 3000000, method: "cash",
      date: "2026-10-10", notes: "", externalReference: "", allocations: [] }, "ADM-001");
    expect(payment.cashSessionId).toBe(mockFinance.list().cashSessions[0].id);
    fireEvent.click(screen.getByRole("button", { name: "Clôturer la caisse" }));
    const closing = within(await screen.findByRole("dialog"));
    fillForm(closing, { "Montant réellement compté": "49900" });
    fireEvent.click(closing.getByRole("button", { name: "Confirmer" }));
    expect(await closing.findByRole("alert")).toHaveTextContent("Validez ou rejetez les paiements");

    const validated = mockPayments.validate(payment.id, payment.revision, "ADM-001");
    fireEvent.click(closing.getByRole("button", { name: "Confirmer" }));
    expect(await closing.findByRole("alert")).toHaveTextContent("Justifiez l’écart de caisse");
    fillForm(closing, { "Justification de l’écart": "Écart confirmé après recomptage" });
    fireEvent.click(closing.getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByText("Caisse clôturée.")).toBeInTheDocument();
    expect(mockFinance.list().cashSessions[0].closing).toMatchObject({ counted: 4990000, expected: 5000000, difference: -10000 });
    expect(() => mockPayments.stop(validated.id, validated.revision, "cancelled", "Erreur", "ADM-001")).toThrow("caisse d’origine est clôturée");
  }, 35000);
});

describe("gestion documentaire sur mocks", () => {
  function useDocumentStorageForTest() {
    const blobs = new Map<string, Blob>();
    const put = vi.spyOn(documentFiles, "put").mockImplementation(async (id, blob) => { blobs.set(id, blob); return id; });
    const get = vi.spyOn(documentFiles, "get").mockImplementation(async (id) => blobs.get(id));
    const digest = crypto.subtle;
    Object.defineProperty(crypto, "subtle", { configurable: true, value: webcrypto.subtle });
    return () => {
      put.mockRestore();
      get.mockRestore();
      Object.defineProperty(crypto, "subtle", { configurable: true, value: digest });
    };
  }

  it("contrôle le fichier, exige un motif de rejet, puis valide une nouvelle version liée à l’étudiant", async () => {
    const restore = useDocumentStorageForTest();
    const access = { read: true, confidential: true };
    try {
      renderApp("/documents/depot?etudiant=ETU-2602121");
      await signIn();
      await screen.findByRole("heading", { name: "Déposer un document" }, { timeout: 12000 });
      const form = within(screen.getByRole("main"));
      fillForm(form, { "Titre du document": "Justificatif de rentrée", "Type de document": "JUSTIFICATIF" });
      const upload = form.getByLabelText("Fichier");
      fireEvent.change(upload, { target: { files: [new File(["Texte"], "justif.pdf", { type: "application/pdf" })] } });
      fireEvent.submit(upload.closest("form")!);
      expect(await form.findByRole("alert")).toHaveTextContent("ne correspond pas au format annoncé");
      fireEvent.change(upload, { target: { files: [new File(["%PDF-1.7\nversion 1"], "justif.pdf", { type: "application/pdf" })] } });
      fireEvent.submit(upload.closest("form")!);
      expect(await screen.findByRole("heading", { name: "Justificatif de rentrée" })).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Rejeter le document" }));
      const rejection = within(await screen.findByRole("dialog"));
      fireEvent.click(rejection.getByRole("button", { name: "Confirmer" }));
      expect(mockDocuments.list(access)[0].versions[0].status).toBe("pending");
      fillForm(rejection, { Motif: "Pièce incomplète" });
      fireEvent.click(rejection.getByRole("button", { name: "Confirmer" }));
      expect(mockDocuments.list(access)[0].versions[0].status).toBe("rejected");

      fireEvent.click(screen.getByRole("button", { name: "Nouvelle version" }));
      const replacement = within(await screen.findByRole("dialog"));
      fillForm(replacement, { "Motif de la nouvelle version": "Pièce complète" });
      fireEvent.change(replacement.getByLabelText("Nouveau fichier"), { target: {
        files: [new File(["%PDF-1.7\nversion 2"], "justif-complet.pdf", { type: "application/pdf" })],
      } });
      fireEvent.submit(replacement.getByLabelText("Nouveau fichier").closest("form")!);
      expect(await screen.findByText("Nouvelle version déposée.")).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Valider le document" }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
      const record = mockDocuments.list(access)[0];
      expect(record.versions.map(({ status }) => status)).toEqual(["validated", "rejected"]);
      expect(record.versions[0].checksum).toMatch(/^[0-9a-f]{64}$/);
      await expect(mockDocuments.file(record.id, record.versions[1].id, "ADM-001", access, "Téléchargement"))
        .resolves.toMatchObject({ version: { name: "justif.pdf" } });
      fireEvent.click(screen.getByRole("link", { name: /Mialy Rajaona · ETU-2602121/ }));
      fireEvent.click(await screen.findByRole("tab", { name: "Documents administratifs" }));
      expect(within(await screen.findByRole("table", { name: "Documents liés à l’étudiant" })).getByRole("link", { name: "Justificatif de rentrée" })).toBeInTheDocument();
      const confidential = await mockDocuments.deposit({ title: "Identité confidentielle", description: "", typeId: "PIECE-ID", expiry: "",
        links: [{ type: "student", id: "ETU-2602121", role: "owner" }] },
        new File(["%PDF-1.7\nidentité"], "identite.pdf", { type: "application/pdf" }), "ADM-001", access);
      const limited = { read: true, confidential: false };
      expect(mockDocuments.list(limited).map(({ id }) => id)).not.toContain(confidential.id);
      await expect(mockDocuments.file(confidential.id, confidential.versions[0].id, "ADM-002", limited, "Téléchargement"))
        .rejects.toThrow("accès est restreint");
    } finally {
      restore();
    }
  }, 40000);

  it("génère, valide et publie une attestation liée au modèle utilisé et réutilise le PDF existant", async () => {
    const restore = useDocumentStorageForTest();
    try {
      renderApp("/documents/generation?type=enrollment&source=ETU-2602121%7C2026%E2%80%932027");
      await signIn();
      fireEvent.click(await screen.findByRole("button", { name: "Afficher l’aperçu" }, { timeout: 12000 }));
      expect(await screen.findByText("INEDIT Université atteste que Mialy Rajaona figure au registre des inscriptions.")).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Générer le PDF" }));
      await screen.findByRole("heading", { name: /Attestation de scolarité · Mialy Rajaona/ });
      fireEvent.click(screen.getByRole("button", { name: "Valider le document" }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
      fireEvent.click(await screen.findByRole("button", { name: "Publier le document" }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
      const access = { read: true, confidential: true };
      const rights = { canReadStudents: true, canReadEvaluations: true, canReadFinance: true, canReadExams: true, canReadAttendance: true };
      const record = mockDocuments.list(access)[0];
      expect(record.versions[0]).toMatchObject({ status: "published", mime: "application/pdf" });
      expect(record.generatedFrom).toMatchObject({ templateVersion: 1, sourceId: "ETU-2602121|2026–2027" });
      const input = { kind: "enrollment" as const, sourceId: record.generatedFrom!.sourceId, templateId: "MODELE-enrollment", expiry: "" };
      expect(mockDocuments.prepare(input, access, rights)).toMatchObject({ existing: record.id, duplicate: true });
      const original = mockDocuments.templates().find((item) => item.id === input.templateId)!;
      const revision = mockDocuments.saveTemplate({ ...original, heading: "Attestation universitaire" }, "ADM-001", undefined, original);
      mockDocuments.activateTemplate(revision.id, revision.revision, "ADM-001");
      expect(mockDocuments.prepare({ ...input, templateId: revision.id }, access, rights)).toMatchObject({ duplicate: false, template: { version: 2 } });
      expect(mockDocuments.list(access)[0].generatedFrom?.templateVersion).toBe(1);
    } finally { restore(); }
  }, 40000);
});

describe("présences sur mocks", () => {
  it("valide une feuille publiée, corrige un retard et répercute un justificatif dans le dossier", async () => {
    renderApp("/presences");
    await signIn();
    fireEvent.click(await screen.findByRole("link", { name: "Algorithmique et programmation" }, { timeout: 12000 }));
    fireEvent.click(await screen.findByRole("button", { name: "Ouvrir l’appel" }));
    expect(await screen.findByText("Appel ouvert.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clôturer l’appel" }));
    let dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "Confirmer" }));
    expect(dialog.getByRole("alert")).toHaveTextContent("Renseignez tous les étudiants");
    fireEvent.click(dialog.getByRole("button", { name: "Revenir à la feuille" }));

    fillForm(within(screen.getByRole("main")), {
      "Présence de Mialy Rajaona": "absent", "Présence de Tiana Rakoto": "late", "Minutes pour Tiana Rakoto": "12",
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer les présences" }));
    for (const action of ["Clôturer l’appel", "Valider l’appel"]) {
      fireEvent.click(screen.getByRole("button", { name: action }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    }
    expect(await screen.findByText("Appel validé.")).toBeInTheDocument();
    expect(screen.queryByLabelText("Présence de Tiana Rakoto")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Corriger Tiana Rakoto" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { "Présence de Tiana Rakoto": "present", "Motif de la correction": "Heure confirmée par l’enseignant" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer la correction" }));
    expect(await screen.findByText(/En retard · 12 min → Présent/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Justificatifs" }));
    fireEvent.click(await screen.findByRole("button", { name: "Nouveau justificatif" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { "Absence concernée": "SEA-0001|ETU-2602121", Motif: "Convocation universitaire" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer le justificatif" }));
    fireEvent.click(await screen.findByRole("button", { name: "Consulter le justificatif de Mialy Rajaona" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { "Motif de la décision": "Convocation vérifiée" });
    fireEvent.click(dialog.getByRole("button", { name: "Accepter le justificatif" }));
    expect(await screen.findByText("Justificatif accepté.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Mialy Rajaona" }));
    fireEvent.click(await screen.findByRole("tab", { name: "Assiduité" }));
    expect(await screen.findByText(/Absence justifiée/)).toBeInTheDocument();
    const attendance = within(screen.getByRole("tabpanel", { name: "Assiduité" }));
    expect(attendance.getByText("Absences justifiées").nextElementSibling).toHaveTextContent("1");
    expect(attendance.getByText("Absences non justifiées").nextElementSibling).toHaveTextContent("0");
  }, 35000);

  it("ouvre les feuilles publiées en lecture seule pour la Direction", async () => {
    renderApp("/presences/seances/SEA-0001");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: /Feuille d’appel/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ouvrir l’appel" })).not.toBeInTheDocument();
  });
});

describe("emploi du temps sur mocks", () => {
  it("détecte un conflit, publie des séances récurrentes et conserve la version précédente", async () => {
    let app = renderApp("/emploi-du-temps/nouveau?enseignement=COURS-0001");
    await signIn();
    await screen.findByRole("heading", { name: "Construire l’emploi du temps" }, { timeout: 12000 });
    const form = within(screen.getByRole("main"));
    fillForm(form, { Activité: "ACT-1", Enseignant: "ENS-0001", Salle: "AMP-A", Créneau: "LUN-08" });
    fireEvent.click(form.getByRole("button", { name: "Vérifier le créneau" }));
    expect(await form.findByText(/Salle déjà occupée/)).toBeInTheDocument();
    expect(form.getByRole("button", { name: "Enregistrer au brouillon" })).toBeDisabled();
    fillForm(form, { Créneau: "LUN-10", Récurrence: "weekly", "Fin de récurrence": "2026-09-14" });
    fireEvent.click(form.getByRole("button", { name: "Vérifier le créneau" }));
    expect(await form.findByRole("heading", { name: "2 séance(s) dans l’aperçu" })).toBeInTheDocument();
    fireEvent.click(form.getByRole("button", { name: "Enregistrer au brouillon" }));
    await screen.findByText("Séances ajoutées au brouillon.");
    fireEvent.click(screen.getByRole("link", { name: "Versions et publication" }));
    for (const action of ["Soumettre à vérification", "Valider le planning", "Publier le planning"]) {
      fireEvent.click(await screen.findByRole("button", { name: action }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    }
    expect(await screen.findByText("Planning publié.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Consulter V1" }));
    expect(await screen.findByText(/08:00–10:00/)).toBeInTheDocument();
    expect(screen.queryByText(/10:00–12:00/)).not.toBeInTheDocument();
    app.unmount();

    app = renderApp("/emploi-du-temps/versions");
    fireEvent.click(await screen.findByRole("button", { name: "Ouvrir un brouillon" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    fireEvent.click(screen.getByRole("link", { name: "Agenda" }));
    fireEvent.click((await screen.findAllByRole("link", { name: "Modifier la séance" }))[1]);
    await screen.findByRole("heading", { name: "Modifier une séance" });
    fillForm(within(screen.getByRole("main")), { "Action sur la séance": "cancelled", Motif: "Intervention technique" });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer la modification" }));
    expect(await screen.findByText("Séance annulée dans le brouillon.")).toBeInTheDocument();
    expect(screen.getByText("Annulée", { exact: true })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Versions et publication" }));
    fireEvent.click(await screen.findByRole("link", { name: "Consulter V2" }));
    expect(await screen.findByText(/10:00–12:00/)).toBeInTheDocument();
    expect(screen.queryByText("Annulée", { exact: true })).not.toBeInTheDocument();
  }, 35000);
});

describe("offre d’enseignement sur mocks", () => {
  it("planifie plusieurs cibles et ouvre l’enseignement quand les heures sont réparties", async () => {
    let app = renderApp("/enseignements/nouveau?programme=sciences-v1&ec=info-v1-inf303");
    await signIn();
    await screen.findByRole("heading", { name: "Nouvel enseignement" }, { timeout: 9000 });
    const main = within(screen.getByRole("main"));
    expect(main.getByLabelText("Élément constitutif")).toHaveValue("info-v1-inf303");
    fillForm(main, { Classe: "2026–2027.sciences.2.A", Vague: "main", Groupe: "TD-01" });
    fireEvent.click(main.getByRole("button", { name: "Ajouter cette cible" }));
    fillForm(main, { Groupe: "TD-02" });
    fireEvent.click(main.getByRole("button", { name: "Ajouter cette cible" }));
    fillForm(main, { Groupe: "" });
    expect(main.getByRole("button", { name: "Ajouter cette cible" })).toBeDisabled();
    fireEvent.click(main.getByRole("button", { name: "Planifier l’enseignement" }));
    await screen.findByRole("heading", { name: "Bases de données" });

    fireEvent.click(screen.getByRole("button", { name: "Ouvrir l’enseignement" }));
    let dialog = within(await screen.findByRole("dialog"));
    fireEvent.click(dialog.getByRole("button", { name: "Confirmer" }));
    expect(dialog.getByRole("alert")).toHaveTextContent("Répartissez la totalité");
    fireEvent.click(dialog.getByRole("button", { name: "Revenir à la fiche" }));

    fireEvent.click(screen.getByRole("button", { name: "Ajouter une activité" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Intitulé: "Ateliers de modélisation", "Type d’activité": "practical", "Volume de l’activité (heures)": "28" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer l’activité" }));
    fireEvent.click(screen.getByRole("button", { name: "Ajouter un enseignant" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Enseignant: "ENS-0001", "Heures attribuées": "20" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer l’enseignant" }));
    fireEvent.click(screen.getByRole("button", { name: "Ajouter un enseignant" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Enseignant: "ENS-0002", "Heures attribuées": "8" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer l’enseignant" }));
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir l’enseignement" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    expect(await screen.findByRole("button", { name: "Démarrer l’enseignement" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ajouter une activité" })).not.toBeInTheDocument();
    app.unmount();

    app = renderApp("/enseignements/COURS-0002");
    expect(await screen.findByRole("heading", { name: "Bases de données" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Programme V1" })).toHaveAttribute("href", "/programmes/sciences-v1");
    expect(screen.getByRole("link", { name: "Marc Laurent" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /TD-02/ })).toBeInTheDocument();
    app.unmount();
  }, 25000);
});

describe("UE et programmes versionnés sur mocks", () => {
  it("rattache un EC, publie une nouvelle version et alimente les affectations de la classe", async () => {
    let app = renderApp("/matieres/nouveau?formation=sciences");
    await signIn();
    await screen.findByRole("heading", { name: "Nouvelle matière" }, { timeout: 9000 });
    fillForm(within(screen.getByRole("main")), { Code: "INF204", Intitulé: "Analyse des données", "Type de matière": "practical" });
    fireEvent.click(screen.getByRole("button", { name: "Créer la matière" }));
    expect(await screen.findByRole("heading", { name: "Analyse des données" })).toBeInTheDocument();
    app.unmount();

    app = renderApp("/ues/nouvelle");
    await screen.findByRole("heading", { name: "Nouvelle unité d’enseignement" });
    fillForm(within(screen.getByRole("main")), { Code: "UE-DATA", Intitulé: "Données", "Formation associée": "sciences" });
    fireEvent.click(screen.getByRole("checkbox", { name: "INF204 · Analyse des données" }));
    fireEvent.click(screen.getByRole("button", { name: "Créer l’UE" }));
    expect(await screen.findByRole("link", { name: "Analyse des données" })).toBeInTheDocument();
    app.unmount();

    app = renderApp("/programmes/sciences-v1");
    expect(await screen.findByText("Publié", { exact: true })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ajouter un EC" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Dupliquer la version" }));
    fireEvent.click(await screen.findByRole("button", { name: "Créer la copie" }));
    fireEvent.click(await screen.findByRole("button", { name: "Ajouter un EC" }));
    const form = within(await screen.findByRole("dialog"));
    fillForm(form, { Niveau: "1", Semestre: "S1", "Unité d’enseignement": "UE-DATA",
      "Élément constitutif": "INF204", "Crédits ECTS": "5", Coefficient: "2", "Volume prévu (heures)": "30" });
    fireEvent.click(form.getByRole("button", { name: "Enregistrer l’EC" }));
    expect(await screen.findByRole("link", { name: "Analyse des données" })).toBeInTheDocument();
    for (const action of ["Soumettre à révision", "Valider le programme", "Publier le programme"]) {
      fireEvent.click(screen.getByRole("button", { name: action }));
      fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer" }));
    }
    expect(screen.getByText("Publié", { exact: true })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ajouter un EC" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Version d’origine" }));
    expect(await screen.findByText("Archivé", { exact: true })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Analyse des données" })).not.toBeInTheDocument();
    app.unmount();

    renderApp("/enseignants/ENS-0001/affectations/nouvelle");
    await screen.findByRole("heading", { name: "Nouvelle affectation pédagogique" });
    fillForm(within(screen.getByRole("main")), { Formation: "sciences", Classe: "2026–2027.sciences.1.A" });
    const options = within(screen.getByLabelText("Matière"));
    expect(options.getByRole("option", { name: "INF204 · Analyse des données" })).toBeInTheDocument();
    expect(options.queryByRole("option", { name: "INF302 · Systèmes et réseaux" })).not.toBeInTheDocument();
  }, 25000);
});

describe("enseignants et affectations sur mocks", () => {
  it("crée une fiche, affecte une matière et conserve l’historique après clôture", async () => {
    let app = renderApp("/enseignants/nouveau");
    await signIn();
    await screen.findByRole("heading", { name: "Nouvel enseignant" }, { timeout: 9000 });
    fillForm(within(screen.getByRole("main")), {
      Prénom: "Lina", Nom: "Rakoto", "E-mail professionnel": "lina.rakoto@example.test",
      Département: "dep-sciences", Spécialité: "Informatique appliquée",
    });
    fireEvent.click(screen.getByRole("button", { name: "Créer la fiche" }));
    expect(await screen.findByRole("heading", { name: "Lina Rakoto" })).toBeInTheDocument();
    expect(screen.getByText("ENS-0004")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Ajouter un créneau" }));
    const availability = within(await screen.findByRole("dialog"));
    fillForm(availability, { Jour: "2", "Heure de début": "08:00", "Heure de fin": "11:00" });
    fireEvent.click(availability.getByRole("button", { name: "Enregistrer le créneau" }));
    expect(await screen.findByText("Disponibilité enregistrée.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Voir les affectations" }));
    fireEvent.click(await screen.findByRole("link", { name: "Nouvelle affectation" }));
    await screen.findByRole("heading", { name: "Nouvelle affectation pédagogique" });
    const assignment = within(screen.getByRole("main"));
    fillForm(assignment, { Formation: "sciences", Classe: "2026–2027.sciences.1.A", Vague: "main",
      Matière: "INF101", "Date de fin": "2027-01-29", "Volume prévu (heures)": "12.5" });
    fireEvent.click(assignment.getByRole("button", { name: "Enregistrer l’affectation" }));
    expect(await assignment.findByRole("alert")).toHaveTextContent("Un responsable est déjà affecté");
    fillForm(assignment, { "Rôle pédagogique": "contributor" });
    fireEvent.click(assignment.getByRole("button", { name: "Enregistrer l’affectation" }));
    expect(await screen.findByText("Affectation pédagogique créée.")).toBeInTheDocument();
    expect(screen.getByText("12,5 h")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Programme V1" })).toHaveAttribute("href", "/programmes/sciences-v1");
    fireEvent.click(screen.getByRole("link", { name: "Classe A" }));
    expect(await screen.findByRole("link", { name: "Lina Rakoto" })).toBeInTheDocument();
    app.unmount();

    app = renderApp("/enseignants/ENS-0004/affectations");
    fireEvent.click(await screen.findByRole("button", { name: "Clôturer Algorithmique et programmation" }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Confirmer la clôture" }));
    expect(await screen.findByText("Affectation clôturée.")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /Algorithmique.*Clôturée/ })).toBeInTheDocument();
    app.unmount();

    renderApp("/enseignants/ENS-0004");
    expect(await screen.findByRole("heading", { name: "Lina Rakoto" })).toBeInTheDocument();
    expect(screen.getByText("Mercredi")).toBeInTheDocument();
    expect(screen.getByText("Affectation clôturée")).toBeInTheDocument();
  }, 15000);

  it("permet à la Direction de consulter les enseignants et protège la création", async () => {
    const app = renderApp("/enseignants");
    await signIn("Direction · lecture seule");
    expect(await screen.findByRole("heading", { name: "Gestion des enseignants" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Nouvel enseignant" })).not.toBeInTheDocument();
    app.unmount();
    renderApp("/enseignants/nouveau");
    expect(await screen.findByRole("heading", { name: "Accès interdit" })).toBeInTheDocument();
  });
});

describe("structure académique et affectation sur mocks", () => {
  it("crée une structure et retrouve sur la classe une inscription confirmée dans son groupe", async () => {
    let app = renderApp("/facultes");
    await signIn();
    fireEvent.click(await screen.findByRole("button", { name: "Nouvelle faculté" }));
    let dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Code: "arts", Intitulé: "Arts et création" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    const card = (await screen.findByRole("heading", { name: "Arts et création" })).closest(".ui-card") as HTMLElement;
    fireEvent.click(within(card).getByRole("button", { name: "Ajouter un département" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Code: "creation", Intitulé: "Design" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    fireEvent.click(within(card).getByRole("link", { name: "Voir les formations" }));
    fireEvent.click(await screen.findByRole("button", { name: "Nouvelle formation" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Code: "design", Intitulé: "Licence design", Département: "creation" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    fireEvent.click(await screen.findByRole("link", { name: "Licence design" }));
    fireEvent.click(await screen.findByRole("link", { name: "Voir les niveaux" }));
    fireEvent.click(await screen.findByRole("button", { name: "Ajouter un niveau" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { "Ordre du niveau": "1", Intitulé: "Design — année 1" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    fireEvent.click(await screen.findByRole("link", { name: "Voir les classes" }));
    fireEvent.click(await screen.findByRole("link", { name: "Nouvelle classe" }));
    await screen.findByRole("heading", { name: "Nouvelle classe" });
    fillForm(within(screen.getByRole("main")), { Code: "atelier", Intitulé: "Atelier A", Formation: "design", Niveau: "1", Capacité: "1", "Statut de la classe": "active" });
    fireEvent.click(screen.getByRole("button", { name: "Créer la classe" }));
    fireEvent.click(await screen.findByRole("link", { name: "Voir les vagues" }));
    fireEvent.click(await screen.findByRole("button", { name: "Nouvelle vague" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Code: "rentree", Intitulé: "Rentrée design", Capacité: "2" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    fireEvent.click(await screen.findByRole("link", { name: "Voir les groupes" }));
    fireEvent.click(await screen.findByRole("button", { name: "Nouveau groupe" }));
    dialog = within(await screen.findByRole("dialog"));
    fillForm(dialog, { Code: "td-design", Intitulé: "TD design", Capacité: "2" });
    fireEvent.click(dialog.getByRole("button", { name: "Enregistrer" }));
    const groupPath = "/classes/2026–2027.design.1.ATELIER/vagues/rentree/groupes";
    expect(await screen.findByRole("heading", { name: "TD design" })).toBeInTheDocument();
    app.unmount();

    app = renderApp("/inscriptions-annuelles?etudiant=ETU-2502015");
    fireEvent.click(await screen.findByRole("button", { name: "Continuer" }));
    fireEvent.change(screen.getByLabelText("Formation"), { target: { value: "design" } });
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    expect(within(screen.getByLabelText("Niveau")).getByRole("option", { name: "Design — année 1" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Continuer" }));
    fireEvent.click(await screen.findByRole("button", { name: /TD design.*1 places libres/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continuer vers la validation" }));
    fireEvent.click(screen.getByRole("button", { name: "Valider l’inscription" }));
    await screen.findByRole("heading", { name: "Inscription annuelle validée" });
    app.unmount();

    renderApp(groupPath);
    fireEvent.click(await screen.findByRole("button", { name: "Voir les étudiants de TD design" }));
    expect(screen.getByRole("link", { name: "Marc Delcourt" })).toBeInTheDocument();
    expect(screen.getByText("1 / 2 places occupées")).toBeInTheDocument();
  }, 15000);
});

describe("création, modification et import des dossiers étudiants", () => {
  it("crée un dossier accessible à l’inscription et conserve son matricule après modification", async () => {
    renderApp("/etudiants/nouveau");
    await signIn();
    const form = within(await screen.findByRole("dialog", { name: "Nouvel étudiant" }));
    fillForm(form, { "Prénom": "Lova", "Nom": "Ranaivo", "E-mail universitaire": "lova@etu.example.test", "Formation": "sciences" });
    fireEvent.click(form.getByRole("button", { name: "Créer le dossier" }));
    expect(await screen.findByRole("heading", { name: "Lova Ranaivo" })).toBeInTheDocument();
    expect(screen.getByText("ETU-DEMO-0001")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Modifier le dossier" }));
    const edit = within(await screen.findByRole("dialog", { name: "Modifier le dossier étudiant" }));
    fillForm(edit, { "Nom complet": "Lova Rakoto" });
    fireEvent.click(edit.getByRole("button", { name: "Enregistrer le dossier" }));
    expect(await screen.findByText("Dossier étudiant modifié.")).toBeInTheDocument();
    expect(screen.getByText("ETU-DEMO-0001")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Inscription annuelle" }));
    expect(await screen.findByLabelText("Étudiant")).toHaveValue("ETU-DEMO-0001");
    expect(screen.getByText("L’inscription en attente sera complétée avec cette affectation.")).toBeInTheDocument();
  });

  it("prévisualise le CSV et n’importe que les lignes valides", async () => {
    renderApp("/etudiants/import");
    await signIn();
    const csv = "prenom;nom;email;formation;niveau\nMina;Rabary;mina@etu.example.test;sciences;2\nCamille;Dupont;camille.dupont@etu.example.test;sciences;3\nNina;Test;nina@etu.example.test;inconnue;1";
    const file = new File([csv], "etudiants.csv", { type: "text/csv" });
    Object.defineProperty(file, "arrayBuffer", { value: async () => new TextEncoder().encode(csv).buffer });
    fireEvent.change(await screen.findByLabelText("Parcourir les fichiers"), { target: { files: [file] } });
    expect(await screen.findByText("Cette adresse e-mail est déjà utilisée.")).toBeInTheDocument();
    expect(screen.getByText("Formation inconnue.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Importer la ligne valide" }));
    await screen.findByRole("heading", { name: "Rapport d’importation" });
    fireEvent.click(screen.getByRole("link", { name: "Mina Rabary" }));
    expect(await screen.findByRole("heading", { name: "Mina Rabary" })).toBeInTheDocument();
    expect(screen.getByText(/Licence informatique · Licence 2/)).toBeInTheDocument();
  });
});
