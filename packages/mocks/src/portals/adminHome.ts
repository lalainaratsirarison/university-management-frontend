import { activeAcademicYear } from "../academic-years/mockAcademicYears";
import { mockAttendance } from "../attendance/mockAttendance";
import { documentStatus, type DocumentAccess } from "../documents/documentModels";
import { mockDocuments } from "../documents/mockDocuments";
import { mockEvaluations } from "../evaluations/mockEvaluations";
import { readFinance } from "../finance/financeStorage";
import { mockStudents } from "../students/mockStudents";
import { currentAcademicYear } from "../students/models";

export interface AdminTaskRights {
  proofs: boolean; enrollments: boolean; validateGrades: boolean; publishGrades: boolean; payments: boolean;
  documents: boolean; documentAccess: DocumentAccess;
}
export interface AdminTask {
  id: "proofs" | "enrollments" | "review" | "publish" | "documents" | "payments";
  label: string; detail: string; count: number; to: string; late: boolean;
  /** Page du menu à laquelle la tâche appartient. */
  section: string;
}

// Délai choisi pour l’affichage : aucune règle de l’établissement ne le fixe.
const lateAfterDays = 3;
const day = 86_400_000;

function summary(names: readonly string[]) {
  const unique = [...new Set(names)];
  return unique.slice(0, 2).join(", ") + (unique.length > 2 ? " et " + (unique.length - 2) + " de plus" : "");
}

/** Décisions en attente que la personne a le droit de prendre, les retards d’abord. */
export function adminTasks(rights: AdminTaskRights, now: Date): AdminTask[] {
  const tasks: AdminTask[] = [];
  const add = (task: Omit<AdminTask, "late"> & { late?: boolean }) => { if (task.count) tasks.push({ late: false, ...task }); };
  if (rights.proofs) {
    const proofs = mockAttendance.list().proofs.filter(({ status }) => status === "pending");
    const oldest = Math.min(...proofs.map(({ submittedAt }) => Date.parse(submittedAt)));
    const waiting = proofs.length ? Math.max(0, Math.floor((now.getTime() - oldest) / day)) : 0;
    add({ id: "proofs", label: "Justificatifs d’absence à examiner", count: proofs.length, to: "/presences/justificatifs", section: "/presences",
      detail: waiting ? "Le plus ancien attend depuis " + waiting + (waiting > 1 ? " jours" : " jour") : "Déposés depuis moins d’un jour",
      late: waiting > lateAfterDays });
  }
  if (rights.enrollments) {
    const year = activeAcademicYear() ?? currentAcademicYear;
    const pending = mockStudents.list().flatMap(({ enrollments }) => enrollments.filter((entry) => entry.year === year && entry.status === "pending"));
    add({ id: "enrollments", label: "Inscriptions à valider", count: pending.length, detail: summary(pending.map(({ program }) => program)),
      to: "/etudiants?inscription=pending", section: "/etudiants" });
  }
  if (rights.validateGrades || rights.publishGrades) {
    const evaluations = mockEvaluations.list();
    const review = rights.validateGrades ? evaluations.filter(({ status }) => status === "review") : [];
    const validated = rights.publishGrades ? evaluations.filter(({ status }) => status === "validated") : [];
    add({ id: "review", label: "Notes à valider", count: review.length, detail: summary(review.map(({ title }) => title)),
      to: "/evaluations?statut=review", section: "/evaluations" });
    add({ id: "publish", label: "Notes à publier", count: validated.length, detail: summary(validated.map(({ title }) => title)),
      to: "/evaluations?statut=validated", section: "/evaluations" });
  }
  if (rights.documents) {
    const documents = mockDocuments.list(rights.documentAccess).filter((record) => documentStatus(record) === "pending");
    add({ id: "documents", label: "Documents à vérifier", count: documents.length, detail: summary(documents.map(({ title }) => title)),
      to: "/documents/validations", section: "/documents/validations" });
  }
  if (rights.payments) {
    const payments = readFinance().payments.filter(({ status }) => status === "pending");
    add({ id: "payments", label: "Paiements à vérifier", count: payments.length, detail: summary(payments.map(({ studentName }) => studentName)),
      to: "/finance/paiements", section: "/finance/paiements" });
  }
  return tasks.sort((a, b) => Number(b.late) - Number(a.late));
}
