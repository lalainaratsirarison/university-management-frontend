import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, configure, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { adminId, studentAccountId } from "@university/mocks/accounts/fixtures";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import type { AttendanceStatus } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance } from "@university/mocks/attendance/mockAttendance";
import type { Evaluation } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { publish as publishSessions } from "@university/mocks/portals/testData";
import { mockSessions, sessionsStorageKey } from "@university/mocks/session/mockSessions";
import { studentSession } from "@university/mocks/session/portalSessions";
import App from "./App";

configure({ asyncUtilTimeout: 5000 });

const saved = new Map<string, string>();

beforeEach(() => {
  // jsdom n’ouvre pas les fenêtres modales.
  HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
  saved.clear();
  sessionStorage.clear();
  vi.mocked(localStorage.getItem).mockImplementation((key) => saved.get(key) ?? null);
  vi.mocked(localStorage.setItem).mockImplementation((key, value) => { saved.set(key, value); });
  vi.mocked(localStorage.removeItem).mockImplementation((key) => { saved.delete(key); });
});

afterEach(() => { vi.useRealTimers(); });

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

const attendanceKey = "inedit.admin.demo.attendance.v1";
const teacher = { id: "ADM-008", roles: ["ENSEIGNANT"] };
const admin = { id: adminId, roles: ["ADMIN"] };
const mialy = "ETU-2602121";
const course = "Algorithmique et programmation";
const proofsPath = "/assiduite/justificatifs";

function setDate(value: string) {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(value));
}

function closeCall(status: AttendanceStatus = "absent") {
  const sheet = mockAttendance.open("SEA-0001", teacher).sheets.find(({ occurrence }) => occurrence.id === "SEA-0001")!;
  mockAttendance.saveMarks("SEA-0001", sheet.rows.map((row) => row.studentId === mialy
    ? { ...row, status, minutes: status === "late" ? 12 : 0 } : { ...row, status: "present" as const }), teacher, sheet.revision ?? 0);
  mockAttendance.transition("SEA-0001", "close", teacher);
}

function depositedProof(reason = "Certificat médical") {
  mockAttendance.submitProof({ occurrenceId: "SEA-0001", studentId: mialy, type: "medical", reason }, admin);
  return mockAttendance.list().proofs[0].id;
}

async function openDeposit() {
  fireEvent.click(await screen.findByRole("button", { name: "Déposer un justificatif" }));
  return within(screen.getByRole("dialog", { name: "Déposer un justificatif" }));
}

async function submitDeposit(dialog: ReturnType<typeof within>) {
  await act(async () => { fireEvent.click(dialog.getByRole("button", { name: "Déposer le justificatif" })); });
}

it("montre l’absence provisoire, puis le taux dès la validation de l’appel", async () => {
  closeCall();
  renderApp("/assiduite");
  await signIn();
  const table = within(await screen.findByRole("table", { name: "Absences et retards" }));
  expect(table.getByText(course)).toBeInTheDocument();
  expect(table.getByText("Provisoire")).toBeInTheDocument();
  expect(screen.getByText("Aucun appel validé pour le moment")).toBeInTheDocument();
  expect(screen.queryByText("0 %")).not.toBeInTheDocument();
  mockAttendance.transition("SEA-0001", "validate", admin);
  storageChanged(attendanceKey);
  expect(screen.getByText("0 %")).toBeInTheDocument();
  expect(screen.getByText("Sous le seuil")).toBeInTheDocument();
  expect(screen.queryByText("Provisoire")).not.toBeInTheDocument();
  expect(screen.queryByText("Aucun appel validé pour le moment")).not.toBeInTheDocument();
});

it("affiche un retard sans proposer de le justifier", async () => {
  closeCall("late");
  mockAttendance.transition("SEA-0001", "validate", admin);
  renderApp("/assiduite");
  await signIn();
  expect(await screen.findByText("En retard · 12 min")).toBeInTheDocument();
  expect(screen.getByText("100 %")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /^Justifier/ })).not.toBeInTheDocument();
});

it("dépose un justificatif depuis l’absence, qui n’est alors plus proposée", async () => {
  closeCall();
  renderApp("/assiduite");
  await signIn();
  fireEvent.click(await screen.findByRole("link", { name: /^Justifier l’absence/ }));
  const dialog = within(await screen.findByRole("dialog", { name: "Déposer un justificatif" }));
  expect(dialog.getByLabelText(/Absence concernée/)).toHaveValue("SEA-0001");
  fireEvent.change(dialog.getByLabelText(/Motif/), { target: { value: "Consultation médicale" } });
  await submitDeposit(dialog);
  const table = within(await screen.findByRole("table", { name: "Mes justificatifs" }));
  expect(table.getByText("À traiter")).toBeInTheDocument();
  expect(table.getByText("Consultation médicale")).toBeInTheDocument();
  expect(mockAttendance.list().proofs).toMatchObject([{ studentId: mialy, occurrenceId: "SEA-0001", type: "medical", status: "pending" }]);
  const next = await openDeposit();
  expect(next.getByRole("option", { name: "Aucune absence à justifier" })).toBeInTheDocument();
  expect(next.queryByRole("option", { name: new RegExp(course) })).not.toBeInTheDocument();
});

it("lit le motif d’un refus et permet un nouveau dépôt", async () => {
  closeCall();
  const id = depositedProof();
  renderApp(proofsPath);
  await signIn();
  expect(await screen.findByText("À traiter")).toBeInTheDocument();
  mockAttendance.reviewProof(id, "rejected", "Pièce illisible", admin);
  storageChanged(attendanceKey);
  expect(screen.getByText("Refusé")).toBeInTheDocument();
  expect(screen.getByText("Pièce illisible")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^Déposer à nouveau/ }));
  const dialog = within(screen.getByRole("dialog", { name: "Déposer un justificatif" }));
  expect(dialog.getByLabelText(/Absence concernée/)).toHaveValue("SEA-0001");
  expect(dialog.getByText("Dernier refus : Pièce illisible")).toBeInTheDocument();
  fireEvent.change(dialog.getByLabelText(/Motif/), { target: { value: "Nouvelle copie" } });
  await submitDeposit(dialog);
  expect(await screen.findByText("À traiter")).toBeInTheDocument();
  expect(screen.getByText("Pièce illisible")).toBeInTheDocument();
  expect(mockAttendance.list().proofs.map(({ status }) => status)).toEqual(["pending", "rejected"]);
});

it("refuse un fichier non accepté sans rien enregistrer ni perdre la saisie", async () => {
  closeCall();
  renderApp(proofsPath + "?absence=SEA-0001");
  await signIn();
  const dialog = within(await screen.findByRole("dialog", { name: "Déposer un justificatif" }));
  fireEvent.change(dialog.getByLabelText(/Motif/), { target: { value: "Consultation médicale" } });
  const input = dialog.getByLabelText(/Pièce justificative/);
  fireEvent.change(input, { target: { files: [new File(["texte"], "note.txt", { type: "text/plain" })] } });
  await submitDeposit(dialog);
  expect(dialog.getByText("Choisissez un PDF, PNG ou JPEG de 512 Ko maximum.")).toBeInTheDocument();
  expect(dialog.getByLabelText(/Motif/)).toHaveValue("Consultation médicale");
  expect(mockAttendance.list().proofs).toEqual([]);
  fireEvent.change(input, { target: { files: [new File(["%PDF"], "certificat.pdf", { type: "application/pdf" })] } });
  await submitDeposit(dialog);
  expect(await screen.findByRole("link", { name: "certificat.pdf" })).toHaveAttribute("download", "certificat.pdf");
  expect(mockAttendance.list().proofs[0].attachment).toMatchObject({ name: "certificat.pdf", mime: "application/pdf" });
});

it("garde la saisie quand l’absence est corrigée entre-temps", async () => {
  closeCall();
  renderApp(proofsPath + "?absence=SEA-0001");
  await signIn();
  const dialog = within(await screen.findByRole("dialog", { name: "Déposer un justificatif" }));
  fireEvent.change(dialog.getByLabelText(/Motif/), { target: { value: "Consultation médicale" } });
  mockAttendance.correct("SEA-0001", { studentId: mialy, status: "present", minutes: 0 }, "Erreur de saisie", admin);
  storageChanged(attendanceKey);
  expect(dialog.getByText("Cette absence n’est plus à justifier.")).toBeInTheDocument();
  expect(dialog.getByLabelText(/Absence concernée/)).toHaveValue("SEA-0001");
  await submitDeposit(dialog);
  expect(dialog.getByText("Choisissez une absence d’un appel clôturé ou validé.")).toBeInTheDocument();
  expect(dialog.getByLabelText(/Motif/)).toHaveValue("Consultation médicale");
  expect(mockAttendance.list().proofs).toEqual([]);
});

it("garde visible un justificatif dont l’absence a été corrigée", async () => {
  closeCall();
  const id = depositedProof();
  mockAttendance.correct("SEA-0001", { studentId: mialy, status: "present", minutes: 0 }, "Erreur de saisie", admin);
  mockAttendance.reviewProof(id, "rejected", "Absence annulée", admin);
  renderApp(proofsPath);
  await signIn();
  expect(await screen.findByText("Absence annulée")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /^Déposer à nouveau/ })).not.toBeInTheDocument();
});

it.each([
  ["INCONNUE", "Cette absence ne figure pas parmi vos absences à justifier."],
  ["SEA-0001", "Un justificatif est déjà en attente ou accepté pour cette absence."],
])("explique pourquoi l’absence %s de l’adresse n’est pas proposée", async (id, message) => {
  closeCall();
  depositedProof();
  renderApp(proofsPath + "?absence=" + id);
  await signIn();
  expect(await screen.findByText(message)).toBeInTheDocument();
  expect(screen.queryByRole("dialog", { name: "Déposer un justificatif" })).not.toBeInTheDocument();
});

it("ne présélectionne aucune autre absence quand celle de l’adresse est inconnue", async () => {
  closeCall();
  renderApp(proofsPath + "?absence=INCONNUE");
  await signIn();
  const dialog = await openDeposit();
  expect(dialog.getByLabelText(/Absence concernée/)).toHaveValue("");
});

it("ouvre l’agenda sur la dernière séance publiée, avec l’ancien horaire d’un report", async () => {
  setDate("2026-12-28T10:00:00");
  renderApp("/emploi-du-temps");
  await signIn();
  expect(await screen.findByText(course)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Semaine du 7 sept. 2026/ })).toBeInTheDocument();
  publishSessions(([entry]) => [{ ...entry, date: "2026-09-09", status: "moved", reason: "Salle indisponible",
    previous: { date: entry.date, start: "08:00", end: "10:00", roomLabel: "Ancienne salle" } }]);
  storageChanged("inedit.admin.demo.schedule.v1");
  expect(screen.getByText("Ancien horaire : 7 sept. 2026 · 08:00–10:00 · Ancienne salle")).toBeInTheDocument();
  expect(screen.getByText("Motif : Salle indisponible")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Semaine suivante" }));
  expect(screen.getByText("Aucune séance pour cette semaine")).toBeInTheDocument();
});

it("ouvre l’agenda sur la semaine de l’adresse, et ignore une date invalide", async () => {
  renderApp("/emploi-du-temps?semaine=2026-09-16");
  await signIn();
  expect(await screen.findByRole("heading", { name: /Semaine du 14 sept. 2026/ })).toBeInTheDocument();
  cleanup();
  renderApp("/emploi-du-temps?semaine=demain");
  expect(await screen.findByRole("heading", { name: /Semaine du 7 sept. 2026/ })).toBeInTheDocument();
});

it("présente sur l’accueil la séance du jour et l’assiduité réelle", async () => {
  setDate("2026-09-07T06:00:00");
  renderApp("/");
  await signIn();
  expect(await screen.findByRole("heading", { name: course })).toBeInTheDocument();
  expect(screen.getByText("Rien en attente.")).toBeInTheDocument();
  expect(screen.queryByText("Assiduité", { selector: "strong" })).not.toBeInTheDocument();
  expect(screen.queryByText("96 %")).not.toBeInTheDocument();
  expect(screen.queryByText("Prochain examen")).not.toBeInTheDocument();
  expect(screen.queryByText(/18 mars/)).not.toBeInTheDocument();
  closeCall();
  mockAttendance.transition("SEA-0001", "validate", admin);
  storageChanged(attendanceKey);
  expect(screen.getByText("0 %")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Justifier : " + course })).toHaveAttribute("href", proofsPath + "?absence=SEA-0001");
  publishSessions(([entry]) => [{ ...entry, status: "cancelled", reason: "Grève" }]);
  storageChanged("inedit.admin.demo.schedule.v1");
  expect(screen.getByRole("heading", { name: "Aucune séance à venir" })).toBeInTheDocument();
  expect(screen.getByText("Annulée")).toBeInTheDocument();
});

it.each([
  ["/", "Bonjour Mialy"], ["/cours", "Mes cours"], ["/emploi-du-temps", "Emploi du temps"], ["/assiduite", "Assiduité"],
  [proofsPath, "Justificatifs d’absence"], ["/notes", "Notes et résultats"], ["/examens", "Examens"], ["/demarches", "Mes démarches"], ["/profil", undefined],
])("ne montre rien d’un autre étudiant (%s)", async (path, title) => {
  closeCall();
  mockAttendance.correct("SEA-0001", { studentId: "ETU-2602122", status: "absent", minutes: 0 }, "Oubli", admin);
  mockAttendance.submitProof({ occurrenceId: "SEA-0001", studentId: "ETU-2602122", type: "medical", reason: "Motif de Tiana" }, admin);
  renderApp(path);
  await signIn();
  expect(await screen.findByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  expect(document.body).not.toHaveTextContent("Tiana");
  expect(document.body).not.toHaveTextContent("Architecture des systèmes");
});

it("propose de réessayer quand les données de l’accueil sont illisibles", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  setDate("2026-09-07T18:00:00");
  publishSessions((entries) => [...entries, { ...entries[0], id: "SEA-0009", date: "2026-09-08" }]);
  localStorage.setItem("inedit.admin.demo.attendance.v1", "{abîmé");
  renderApp("/");
  await signIn();
  expect(await screen.findByText("Cette page n’a pas pu être affichée.")).toBeInTheDocument();
  localStorage.removeItem("inedit.admin.demo.attendance.v1");
  fireEvent.click(screen.getByRole("button", { name: "Réessayer" }));
  expect(await screen.findByRole("heading", { name: "Plus de cours aujourd’hui" })).toBeInTheDocument();
});
