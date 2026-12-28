import { mockAcademicStructure } from "../academic-structure/mockAcademicStructure";
import { targetRoster } from "../academic-structure/assignmentCapacity";
import { mockAudit } from "../audit/mockAudit";
import { mockSchedule } from "../scheduling/mockSchedule";
import { mockStudents } from "../students/mockStudents";
import type { Attendance } from "../students/models";
import { attendanceStatuses, durationMinutes, formatMark, justified, proofTypes, type AbsenceProof, type AttendanceActor,
  type AttendanceEvent, type AttendanceMark, type AttendanceSheet, type AttendanceThresholds, type PublishedOccurrence } from "./attendanceModels";

const key = "inedit.admin.demo.attendance.v1";
interface AttendanceData { sheets: AttendanceSheet[]; proofs: AbsenceProof[]; thresholds: AttendanceThresholds }

function list(): AttendanceData {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) as AttendanceData : { sheets: [], proofs: [], thresholds: { minimumRate: 80, maximumAbsences: 3 } };
}

export function publishedOccurrences(): PublishedOccurrence[] {
  return mockSchedule.list().plans.flatMap(({ yearId, versions }) => {
    const version = versions[0];
    return version ? version.occurrences.map((occurrence) => ({ occurrence, yearId, version: version.number })) : [];
  });
}

export function occurrenceRoster({ occurrence }: PublishedOccurrence) {
  return targetRoster(mockAcademicStructure.list(), mockStudents.list(), occurrence.targets);
}

function requireSheet(data: AttendanceData, id: string) {
  const sheet = data.sheets.find(({ occurrence }) => occurrence.id === id);
  if (!sheet) throw new Error("Cette feuille d’appel est introuvable.");
  return sheet;
}

function event(actor: AttendanceActor, action: string, detail: string, method: AttendanceEvent["method"]): AttendanceEvent {
  return { id: crypto.randomUUID(), at: new Date().toISOString(), actor, action, detail, method };
}

function persist(data: AttendanceData, actor: AttendanceActor, target: string, detail: string) {
  localStorage.setItem(key, JSON.stringify(data));
  mockAudit.record({ actorId: actor.id, action: "ATTENDANCE_UPDATED", target, detail, outcome: "recorded" });
  return data;
}

function record(data: AttendanceData, sheet: AttendanceSheet, actor: AttendanceActor, action: string, detail: string, method: AttendanceEvent["method"] = "Manuelle") {
  sheet.events.unshift(event(actor, action, detail, method));
  // Un justificatif ne change pas la feuille : il ne doit pas bloquer une saisie ou une validation en cours.
  if (method !== "Justificatif") sheet.revision = (sheet.revision ?? 0) + 1;
  return persist(data, actor, sheet.occurrence.subject, sheet.occurrence.id + " · " + action + " · " + detail);
}

function validMark(sheet: AttendanceSheet, mark: AttendanceMark, pendingAllowed: boolean) {
  if (!Object.hasOwn(attendanceStatuses, mark.status) || (!pendingAllowed && mark.status === "pending")) {
    throw new Error("Choisissez un statut de présence.");
  }
  const timed = mark.status === "late" || mark.status === "partial" || mark.status === "early";
  const duration = durationMinutes(sheet.occurrence.start, sheet.occurrence.end);
  if (timed && (!Number.isInteger(mark.minutes) || mark.minutes <= 0 || mark.minutes >= duration)) {
    throw new Error("Saisissez un nombre de minutes inférieur à la durée de la séance.");
  }
  return { studentId: mark.studentId, status: mark.status, minutes: timed ? mark.minutes : 0 };
}

function openSheet(data: AttendanceData, source: PublishedOccurrence, roster: { studentId: string; name: string }[], actor: AttendanceActor, examPaperId?: string) {
  if (data.sheets.some(({ occurrence }) => occurrence.id === source.occurrence.id)) throw new Error("Cet appel a déjà été ouvert.");
  const rows = roster.map(({ studentId, name }) => ({ studentId, name, status: "pending" as const, minutes: 0 }));
  if (!rows.length) throw new Error("Aucun dossier étudiant actif dans ce public. Vérifiez les affectations.");
  const sheet: AttendanceSheet = { ...source, examPaperId, status: "open", rows, events: [] };
  data.sheets.push(sheet);
  return record(data, sheet, actor, "Appel ouvert", rows.length + " étudiant(s) attendu(s)");
}

export function attendanceMetrics(data: AttendanceData, yearId: string) {
  const result = new Map<string, Attendance>();
  for (const sheet of data.sheets) {
    if (sheet.examPaperId || sheet.yearId !== yearId || sheet.status !== "validated") continue;
    for (const row of sheet.rows) {
      const totals = result.get(row.studentId) ?? { classes: 0, justified: 0, unjustified: 0 };
      totals.classes++;
      if (row.status === "absent") {
        if (justified(data.proofs, sheet.occurrence.id, row)) totals.justified++;
        else totals.unjustified++;
      }
      result.set(row.studentId, totals);
    }
  }
  return result;
}

function requireRevision(sheet: AttendanceSheet, revision: number | undefined) {
  if (revision !== undefined && (sheet.revision ?? 0) !== revision) throw new Error("Cette feuille a été modifiée. Rechargez-la pour voir la dernière version.");
}

export const mockAttendance = {
  list,
  reset() { localStorage.removeItem(key); },

  open(id: string, actor: AttendanceActor) {
    const source = publishedOccurrences().find(({ occurrence }) => occurrence.id === id && occurrence.status !== "cancelled");
    if (!source) throw new Error("Seule une séance publiée et maintenue peut faire l’objet d’un appel.");
    return openSheet(list(), source, occurrenceRoster(source), actor);
  },

  openExam(source: PublishedOccurrence, roster: { studentId: string; name: string }[], actor: AttendanceActor, paperId: string) {
    return openSheet(list(), source, roster, actor, paperId);
  },

  saveMarks(id: string, marks: AttendanceMark[], actor: AttendanceActor, revision: number) {
    const data = list();
    const sheet = requireSheet(data, id);
    requireRevision(sheet, revision);
    if (sheet.status !== "open" && sheet.status !== "inProgress") throw new Error("La feuille d’appel est en lecture seule.");
    if (!sheet.examPaperId && !publishedOccurrences().some(({ occurrence }) => occurrence.id === id && occurrence.status !== "cancelled")) {
      throw new Error("La séance est annulée dans la dernière version publiée.");
    }
    const byId = new Map(marks.map((row) => [row.studentId, row]));
    if (byId.size !== marks.length || marks.length !== sheet.rows.length || sheet.rows.some(({ studentId }) => !byId.has(studentId))) {
      throw new Error("La liste doit contenir chaque étudiant attendu une seule fois.");
    }
    const updates = sheet.rows.map((row) => ({ ...row, ...validMark(sheet, byId.get(row.studentId)!, true) }));
    const changes = updates.flatMap((row, index) => {
      const previous = sheet.rows[index];
      return row.status === previous.status && row.minutes === previous.minutes ? [] :
        [event(actor, "Présence enregistrée", row.name + " · " + formatMark(previous) + " → " + formatMark(row), "Manuelle")];
    });
    if (!changes.length) return data;
    sheet.rows = updates;
    sheet.status = "inProgress";
    sheet.revision = revision + 1;
    sheet.events.unshift(...changes);
    return persist(data, actor, sheet.occurrence.subject, id + " · " + changes.length + " présence(s) enregistrée(s)");
  },

  transition(id: string, action: "close" | "validate" | "cancel", actor: AttendanceActor, reason = "", revision?: number) {
    const data = list();
    const sheet = requireSheet(data, id);
    requireRevision(sheet, revision);
    const live = sheet.status === "open" || sheet.status === "inProgress";
    if (action === "cancel") {
      if (sheet.status === "validated" || sheet.status === "cancelled" || !reason.trim() || reason.length > 200) {
        throw new Error("Renseignez un motif. Seul un appel non validé peut être annulé.");
      }
      sheet.status = "cancelled";
      return record(data, sheet, actor, "Appel annulé", reason.trim());
    }
    if (!sheet.examPaperId && !publishedOccurrences().some(({ occurrence }) => occurrence.id === id && occurrence.status !== "cancelled")) {
      throw new Error("La séance a été annulée dans le dernier planning publié. Annulez la feuille d’appel.");
    }
    if (action === "close" && live) {
      if (sheet.rows.some(({ status }) => status === "pending")) throw new Error("Renseignez tous les étudiants avant de clôturer.");
      sheet.status = "closed";
      return record(data, sheet, actor, "Appel clôturé", sheet.rows.length + " présence(s) renseignée(s)");
    }
    if (action === "validate" && sheet.status === "closed") {
      sheet.status = "validated";
      return record(data, sheet, actor, "Appel validé", sheet.examPaperId ? "Émargement d’examen validé" : "Assiduité individuelle mise à jour");
    }
    throw new Error("Ce changement d’état est indisponible.");
  },

  correct(id: string, mark: AttendanceMark, reason: string, actor: AttendanceActor, revision?: number) {
    const data = list();
    const sheet = requireSheet(data, id);
    requireRevision(sheet, revision);
    const old = sheet.rows.find(({ studentId }) => studentId === mark.studentId);
    if ((sheet.status !== "closed" && sheet.status !== "validated") || !old) throw new Error("Cette présence ne peut pas être corrigée.");
    if (!reason.trim() || reason.length > 200) throw new Error("Renseignez le motif de la correction.");
    const next = validMark(sheet, mark, false);
    if (old.status === next.status && old.minutes === next.minutes) throw new Error("La présence n’a pas changé.");
    sheet.rows = sheet.rows.map((row) => row.studentId === mark.studentId ? { ...row, ...next } : row);
    return record(data, sheet, actor, "Correction de présence",
      old.name + " · " + formatMark(old) + " → " + formatMark(next) + " · " + reason.trim(), "Correction");
  },

  submitProof(input: Pick<AbsenceProof, "occurrenceId" | "studentId" | "reason" | "type" | "attachment">, actor: AttendanceActor) {
    const data = list();
    const sheet = requireSheet(data, input.occurrenceId);
    const row = sheet.rows.find(({ studentId }) => studentId === input.studentId);
    if (!row || row.status !== "absent" || (sheet.status !== "closed" && sheet.status !== "validated")) {
      throw new Error("Choisissez une absence d’un appel clôturé ou validé.");
    }
    if (!Object.hasOwn(proofTypes, input.type) || !input.reason.trim() || input.reason.length > 400) throw new Error("Renseignez le motif du justificatif.");
    if (data.proofs.some(({ studentId, occurrenceId, status }) => studentId === input.studentId && occurrenceId === input.occurrenceId
      && status !== "rejected")) throw new Error("Un justificatif est déjà en attente ou accepté pour cette absence.");
    data.proofs.unshift({ ...input, reason: input.reason.trim(), id: crypto.randomUUID(), status: "pending", submittedAt: new Date().toISOString() });
    return record(data, sheet, actor, "Justificatif enregistré", row.name, "Justificatif");
  },

  reviewProof(id: string, status: "approved" | "rejected", decision: string, actor: AttendanceActor) {
    const data = list();
    const proof = data.proofs.find((entry) => entry.id === id && entry.status === "pending");
    if (!proof || !decision.trim() || decision.length > 400) throw new Error("Renseignez une décision pour un justificatif en attente.");
    const sheet = requireSheet(data, proof.occurrenceId);
    const row = sheet.rows.find(({ studentId }) => studentId === proof.studentId);
    if (status === "approved" && (row?.status !== "absent" || sheet.status === "cancelled")) {
      throw new Error("L’absence n’est plus applicable. Refusez le justificatif en indiquant le motif.");
    }
    proof.status = status;
    proof.decision = decision.trim();
    return record(data, sheet, actor, status === "approved" ? "Justificatif accepté" : "Justificatif refusé",
      (row?.name ?? proof.studentId) + " · " + proof.decision, "Justificatif");
  },

  saveThresholds(input: AttendanceThresholds, actor: AttendanceActor) {
    if (!Number.isInteger(input.minimumRate) || input.minimumRate < 0 || input.minimumRate > 100 ||
      !Number.isInteger(input.maximumAbsences) || input.maximumAbsences < 1 || input.maximumAbsences > 999) {
      throw new Error("Indiquez un taux entre 0 et 100 et un seuil d’au moins une absence.");
    }
    const data = list();
    data.thresholds = input;
    return persist(data, actor, "Assiduité", "Seuils mis à jour");
  },
};
