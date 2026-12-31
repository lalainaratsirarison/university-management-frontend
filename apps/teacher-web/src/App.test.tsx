import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { addOtherTeacher, publish, useMemoryStorage } from "@university/mocks/portals/testData";
import { initialRoles } from "@university/mocks/roles/fixtures";
import App from "./App";

configure({ asyncUtilTimeout: 5000 });

beforeAll(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    showModal: { configurable: true, value(this: HTMLDialogElement) { this.open = true; } },
    close: { configurable: true, value(this: HTMLDialogElement) { this.open = false; } },
  });
});
useMemoryStorage();
beforeEach(() => { vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 8, 7, 9) }); });
afterEach(() => { vi.useRealTimers(); });

const admin = { id: "ADM-001", roles: ["ADMIN"] };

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

async function openPage(path: string) {
  renderApp(path);
  await signIn();
}

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const confirm = () => fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Confirmer" }));
const otherPortalWrites = (write: () => void) => act(() => { write(); window.dispatchEvent(new Event("storage")); });

function withoutPermission(permission: string) {
  localStorage.setItem("inedit.admin.demo.roles.v5", JSON.stringify(initialRoles.map((role) =>
    role.code === "ENSEIGNANT" ? { ...role, permissions: role.permissions.filter((entry) => entry !== permission) } : role)));
}

it("fait l’appel d’une séance jusqu’à sa clôture", async () => {
  await openPage("/presences");
  fireEvent.click(await screen.findByRole("link", { name: "Algorithmique et programmation" }));
  fireEvent.click(await screen.findByRole("button", { name: "Ouvrir l’appel" }));
  click("Marquer présents les non renseignés");
  fireEvent.change(screen.getByLabelText("Présence de Mialy Rajaona"), { target: { value: "absent" } });
  click("Enregistrer les présences");
  expect(screen.getByText("Feuille d’appel enregistrée.")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Annuler l’appel" })).not.toBeInTheDocument();
  click("Clôturer l’appel");
  expect(screen.getByText("La saisie sera verrouillée. Seule une personne autorisée pourra la corriger.")).toBeInTheDocument();
  confirm();
  expect(screen.getByText("Appel clôturé.")).toBeInTheDocument();
  for (const name of [/Valider l’appel/, /Corriger/, /Annuler l’appel/]) {
    expect(screen.queryByRole("button", { name })).not.toBeInTheDocument();
  }
  const [sheet] = mockAttendance.list().sheets;
  expect(sheet.status).toBe("closed");
  expect(sheet.rows.map(({ name, status }) => [name, status])).toEqual([["Mialy Rajaona", "absent"], ["Tiana Rakoto", "present"]]);
  expect(sheet.events.every(({ actor }) => actor.id === "ADM-008")).toBe(true);
});

it.each([
  ["/presences/seances/SEA-0002", "Séance introuvable"],
  ["/evaluations/EVAL-0002/notes", "Évaluation introuvable"],
])("ne révèle rien de %s, confiée à une autre personne", async (path, title) => {
  addOtherTeacher();
  await openPage(path);
  expect(await screen.findByRole("heading", { name: title })).toBeInTheDocument();
  expect(screen.queryByText(/Droit/)).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /Ouvrir/ })).not.toBeInTheDocument();
});

it("ne liste que ses séances et ses évaluations", async () => {
  addOtherTeacher();
  await openPage("/presences");
  expect(await screen.findByRole("link", { name: "Algorithmique et programmation" })).toBeInTheDocument();
  expect(screen.queryByText("Droit du numérique")).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("link", { name: "Évaluations" })[0]);
  expect(await screen.findByRole("link", { name: "Algorithmique · Contrôle continu" })).toBeInTheDocument();
  expect(screen.queryByText("Droit · Contrôle continu")).not.toBeInTheDocument();
});

it("garde en lecture seule l’appel d’une séance annulée ensuite", async () => {
  mockAttendance.open("SEA-0001", admin);
  publish((entries) => entries.map((entry) => ({ ...entry, status: "cancelled" as const })));
  await openPage("/presences/seances/SEA-0001");
  expect(await screen.findByRole("heading", { name: "Feuille d’appel · Algorithmique et programmation" })).toBeInTheDocument();
  expect(screen.getByText("Mialy Rajaona")).toBeInTheDocument();
  expect(screen.getByText("La dernière version du planning ne maintient plus cette séance.")).toBeInTheDocument();
  expect(screen.queryByLabelText("Présence de Mialy Rajaona")).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Clôturer l’appel" })).not.toBeInTheDocument();
});

it("n’ouvre pas l’appel avant le jour de la séance et l’explique", async () => {
  vi.setSystemTime(new Date(2026, 8, 6, 9));
  await openPage("/presences/seances/SEA-0001");
  expect(await screen.findByText(/L’appel s’ouvre le jour de la séance/)).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Ouvrir l’appel" })).not.toBeInTheDocument();
});

it("laisse saisir avant ce jour un appel déjà ouvert par l’administration", async () => {
  vi.setSystemTime(new Date(2026, 8, 6, 9));
  mockAttendance.open("SEA-0001", admin);
  await openPage("/presences/seances/SEA-0001");
  expect(await screen.findByLabelText("Présence de Mialy Rajaona")).toBeInTheDocument();
  expect(screen.queryByText(/L’appel s’ouvre le jour de la séance/)).not.toBeInTheDocument();
});

it("rend la feuille d’appel consultable sans le droit de faire l’appel", async () => {
  withoutPermission("attendance.record");
  await openPage("/presences/seances/SEA-0001");
  expect(await screen.findByText("Mialy Rajaona")).toBeInTheDocument();
  expect(screen.getByText(/Votre rôle ne permet pas de faire l’appel/)).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Ouvrir l’appel" })).not.toBeInTheDocument();
});

it("saisit les notes puis les soumet à vérification", async () => {
  await openPage("/evaluations/EVAL-0001/notes");
  expect(await screen.findByRole("heading", { name: "Algorithmique · Contrôle continu" })).toBeInTheDocument();
  click("Ouvrir la saisie");
  confirm();
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  fireEvent.change(screen.getByLabelText("Note de Mialy Rajaona"), { target: { value: "14.5" } });
  fireEvent.change(screen.getByLabelText("Note de Tiana Rakoto"), { target: { value: "11" } });
  click("Enregistrer les notes");
  expect(screen.getByText("Notes enregistrées.")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Annuler l’évaluation" })).not.toBeInTheDocument();
  click("Soumettre à vérification");
  confirm();
  const heading = screen.getByRole("heading", { level: 1 }).closest("header") as HTMLElement;
  expect(within(heading).getByText("À vérifier")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Valider les notes" })).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Renvoyer en saisie" })).not.toBeInTheDocument();
  expect(mockEvaluations.list()[0].rows.map(({ rawScore }) => rawScore)).toEqual([14.5, 11]);
});

it("rend les notes consultables sans le droit de les saisir", async () => {
  withoutPermission("grade.update");
  await openPage("/evaluations/EVAL-0001/notes");
  expect(await screen.findByText(/Votre rôle ne permet pas de saisir les notes/)).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Ouvrir la saisie" })).not.toBeInTheDocument();
});

it("ouvre l’agenda sur la semaine utile, avec accès à la feuille d’appel", async () => {
  vi.setSystemTime(new Date(2026, 11, 28, 9));
  await openPage("/emploi-du-temps");
  expect(await screen.findByRole("heading", { name: /Semaine du 7 sept. 2026/ })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Feuille d’appel" })).toHaveAttribute("href", "/presences/seances/SEA-0001");
  click("Semaine suivante");
  expect(screen.getByRole("heading", { name: /Semaine du 14 sept. 2026/ })).toBeInTheDocument();
  click("Semaine précédente");
  otherPortalWrites(() => publish((entries) => entries.map((entry) => ({ ...entry, status: "cancelled" as const }))));
  expect(screen.getByText("Annulée")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Feuille d’appel" })).not.toBeInTheDocument();
});

it("lit la semaine dans l’adresse et ignore une date invalide", async () => {
  await openPage("/emploi-du-temps?semaine=2026-09-16");
  expect(await screen.findByRole("heading", { name: /Semaine du 14 sept. 2026/ })).toBeInTheDocument();
  expect(screen.getByText("Aucune séance pour cette semaine")).toBeInTheDocument();
});

it("ouvre la semaine utile si la date de l’adresse est invalide", async () => {
  await openPage("/emploi-du-temps?semaine=2026-99-99");
  expect(await screen.findByRole("heading", { name: /Semaine du 7 sept. 2026/ })).toBeInTheDocument();
});

it("met à jour la liste des séances quand un autre portail ouvre l’appel", async () => {
  await openPage("/presences");
  expect(await screen.findByText("Planifiée")).toBeInTheDocument();
  otherPortalWrites(() => { mockAttendance.open("SEA-0001", admin); });
  expect(screen.getByText("Ouverte")).toBeInTheDocument();
  expect(screen.getByText("0 / 2")).toBeInTheDocument();
});

it("redirige la saisie des notes vers les évaluations", async () => {
  await openPage("/notes");
  expect(await screen.findByRole("heading", { name: "Évaluations", level: 1 })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Saisie des notes" })).not.toBeInTheDocument();
});

it("compose l’accueil à partir des données et le tient à jour", async () => {
  await openPage("/");
  expect(await screen.findByRole("heading", { level: 1, name: "Lundi 7 septembre" })).toBeInTheDocument();
  expect(screen.getByText("1 séance aujourd’hui")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Faire l’appel" })).toHaveAttribute("href", "/presences/seances/SEA-0001");
  expect(screen.getByText("Rien à terminer.")).toBeInTheDocument();
  expect(document.body).not.toHaveTextContent(/24 copies|18 mars|92,4|Surveillances d’examens|Architecture des systèmes/);
  otherPortalWrites(() => {
    mockAttendance.open("SEA-0001", admin);
    mockEvaluations.transition("EVAL-0001", 1, "entry", "ADM-001");
  });
  expect(screen.getByRole("link", { name: "Continuer l’appel : Algorithmique et programmation" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Saisir les notes : Algorithmique · Contrôle continu" })).toHaveAttribute("href", "/evaluations/EVAL-0001/notes");
  expect(screen.getByText(/0 sur 2 saisies/)).toBeInTheDocument();
});

it("ne propose pas l’appel avant le jour de la séance", async () => {
  vi.setSystemTime(new Date(2026, 8, 4, 9));
  await openPage("/");
  expect(await screen.findByRole("heading", { name: "Pas de cours aujourd’hui" })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Faire l’appel" })).not.toBeInTheDocument();
});

it("n’invente pas de prochaine séance quand il n’y en a plus", async () => {
  vi.setSystemTime(new Date(2026, 8, 7, 10, 1));
  await openPage("/");
  expect(await screen.findByRole("heading", { name: "Aucune séance à venir" })).toBeInTheDocument();
  // La séance du matin reste dans la journée, son appel est encore à faire.
  expect(screen.getByRole("link", { name: "Faire l’appel : Algorithmique et programmation" })).toBeInTheDocument();
});

it("affiche les enseignements attribués", async () => {
  addOtherTeacher();
  await openPage("/cours");
  expect(await screen.findByText("Algorithmique et programmation")).toBeInTheDocument();
  expect(screen.queryByText(/Droit du numérique|Architecture des systèmes/)).not.toBeInTheDocument();
});

it("ne montre pas à l’enseignant la décision sur un justificatif", async () => {
  const [sheet] = mockAttendance.open("SEA-0001", admin).sheets;
  mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => ({ ...row, status: "absent" as const })), admin, sheet.revision ?? 0);
  mockAttendance.transition("SEA-0001", "close", admin);
  mockAttendance.submitProof({ occurrenceId: "SEA-0001", studentId: "ETU-2602121", type: "medical", reason: "Hospitalisation" }, admin);
  mockAttendance.reviewProof(mockAttendance.list().proofs[0].id, "rejected", "Certificat de cardiologie illisible", admin);
  await openPage("/presences/seances/SEA-0001");
  expect(await screen.findByText("Appel clôturé")).toBeInTheDocument();
  expect(screen.queryByText(/cardiologie/)).not.toBeInTheDocument();
});

it("propose de réessayer quand les données de l’accueil sont illisibles", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.setSystemTime(new Date(2026, 8, 7, 18));
  publish((entries) => [...entries, { ...entries[0], id: "SEA-0009", date: "2026-09-08" }]);
  localStorage.setItem("inedit.admin.demo.attendance.v1", "{abîmé");
  await openPage("/");
  expect(await screen.findByText("Cette page n’a pas pu être affichée.")).toBeInTheDocument();
  localStorage.removeItem("inedit.admin.demo.attendance.v1");
  fireEvent.click(screen.getByRole("button", { name: "Réessayer" }));
  expect(await screen.findByRole("heading", { name: "Plus de cours aujourd’hui" })).toBeInTheDocument();
});
