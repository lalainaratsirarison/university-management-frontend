import { mockAudit } from "../audit/mockAudit";
import { calculateSemester } from "./calculateSemester";
import { decisions, juryStatuses, reportStatuses, type Decision, type Jury, type ReportCard, type SemesterRule } from "./resultModels";

const key = "inedit.admin.demo.results.v1";
interface ResultsData { juries: Jury[]; reports: ReportCard[] }

function list(): ResultsData {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) as ResultsData : { juries: [], reports: [] };
}

function write(data: ResultsData, actorId: string, target: string, detail: string) {
  localStorage.setItem(key, JSON.stringify(data));
  mockAudit.record({ action: "SEMESTER_RESULTS_UPDATED", actorId, outcome: "recorded", target, detail });
}

function getJury(data: ResultsData, id: string, revision: number) {
  const jury = data.juries.find((entry) => entry.id === id);
  if (!jury || jury.revision !== revision) throw new Error("Cette délibération a changé. Rechargez la page.");
  return jury;
}

function verifyCalculation(jury: Jury) {
  const calculated = calculateSemester(jury.scope.id, jury.rule);
  const rows = jury.rows.map((row) => ({ ...row, decision: row.suggested, comment: "" }));
  if (JSON.stringify({ scope: jury.scope, rows }) !== JSON.stringify(calculated)) {
    throw new Error("Les sources du calcul ont changé. Recalculez les résultats et vérifiez les décisions.");
  }
}

export function publishedReports(studentId: string) {
  const latest = new Map<string, ReportCard>();
  for (const report of list().reports) {
    if (report.result.studentId !== studentId || report.status !== "published") continue;
    const previous = latest.get(report.scope.id);
    if (!previous || report.version > previous.version) latest.set(report.scope.id, report);
  }
  return [...latest.values()].sort((a, b) => a.scope.year.localeCompare(b.scope.year) || a.scope.period.localeCompare(b.scope.period, "fr", { numeric: true }));
}

export const mockResults = {
  list,
  reset() { localStorage.removeItem(key); },

  prepare(scopeId: string, rule: SemesterRule, actorId: string, reason = "", source?: { id: string; revision: number }) {
    const data = list();
    const current = data.juries.find((jury) => jury.scope.id === scopeId);
    if (!source && current) throw new Error("Une délibération existe déjà pour cette promotion.");
    if (source && (current?.id !== source.id || current.revision !== source.revision || current.status !== "published")) {
      throw new Error("Seule la dernière version publiée peut être révisée.");
    }
    if (source && (!reason.trim() || reason.trim().length > 240)) throw new Error("Indiquez un motif de révision de 240 caractères maximum.");
    const calculated = calculateSemester(scopeId, rule);
    const jury: Jury = {
      ...calculated, id: crypto.randomUUID(), status: "draft", rule, version: (current?.version ?? 0) + 1,
      revision: 1, calculatedAt: new Date().toISOString(), members: current?.members ?? "", reason: reason.trim(),
    };
    data.juries.unshift(jury);
    write(data, actorId, jury.scope.cohort, "Calcul du jury V" + jury.version + (reason.trim() ? " · " + reason.trim() : ""));
    return jury;
  },

  recalculate(id: string, revision: number, rule: SemesterRule, actorId: string) {
    const data = list();
    const jury = getJury(data, id, revision);
    if (jury.status !== "draft") throw new Error("Renvoyez d’abord cette délibération en préparation.");
    Object.assign(jury, calculateSemester(jury.scope.id, rule), { rule, calculatedAt: new Date().toISOString() });
    jury.revision++;
    write(data, actorId, jury.scope.cohort, "Résultats recalculés · décisions réinitialisées");
    return jury;
  },

  saveDecision(id: string, revision: number, studentId: string, decision: Decision, comment: string, actorId: string) {
    const data = list();
    const jury = getJury(data, id, revision);
    const row = jury.rows.find((entry) => entry.studentId === studentId);
    const text = comment.trim();
    if (jury.status !== "draft" || !row?.ready) throw new Error("Ce dossier ne peut pas encore être délibéré.");
    if (!Object.hasOwn(decisions, decision) || text.length > 240 || (!text && decision !== row.suggested)) {
      throw new Error("Motivez toute modification de la décision proposée (240 caractères maximum).");
    }
    const before = row.decision;
    row.decision = decision;
    row.comment = text;
    jury.revision++;
    write(data, actorId, row.studentId, "Décision du jury · " + (before ? decisions[before] + " → " : "") + decisions[decision] + (text ? " · " + text : ""));
    return jury;
  },

  transition(id: string, revision: number, next: keyof typeof juryStatuses, actorId: string, input = "") {
    const data = list();
    const jury = getJury(data, id, revision);
    const text = input.trim();
    if (next === "validated" && jury.status === "draft") {
      verifyCalculation(jury);
      if (!jury.rows.length || jury.rows.some(({ ready, decision }) => !ready || !decision)) throw new Error("Complétez les dossiers avant de valider le jury.");
      if (!text || text.length > 240) throw new Error("Renseignez les membres du jury (240 caractères maximum).");
      jury.members = text;
      jury.validatedAt = new Date().toISOString();
      jury.validatedBy = actorId;
    } else if (next === "draft" && jury.status === "validated") {
      if (!text || text.length > 240) throw new Error("Renseignez le motif du retour en préparation.");
      if (data.reports.some((report) => report.juryId === id)) throw new Error("Cette délibération est déjà liée à des bulletins.");
      delete jury.validatedAt;
      delete jury.validatedBy;
    } else if (next === "published" && jury.status === "validated") {
      verifyCalculation(jury);
      jury.publishedAt = new Date().toISOString();
    } else throw new Error("Ce changement de statut est indisponible.");
    jury.status = next;
    jury.revision++;
    write(data, actorId, jury.scope.cohort, "Jury " + juryStatuses[next].toLocaleLowerCase("fr") + (next === "draft" ? " · " + text : ""));
    return jury;
  },

  generate(juryId: string, actorId: string) {
    const data = list();
    const jury = data.juries.find(({ id }) => id === juryId);
    if (!jury || jury.status !== "published") throw new Error("Publiez le jury avant de générer les bulletins.");
    if (data.reports.some((entry) => entry.juryId === juryId)) throw new Error("Les bulletins de ce jury sont déjà générés.");
    const timestamp = new Date().toISOString();
    const created = jury.rows.map((result): ReportCard => ({
      id: crypto.randomUUID(), juryId, version: jury.version, scope: jury.scope, rule: jury.rule, result,
      generatedAt: timestamp, generatedBy: actorId, status: "draft", reason: jury.reason,
    }));
    data.reports.unshift(...created);
    write(data, actorId, jury.scope.cohort, created.length + " bulletin(s) généré(s) · V" + jury.version);
    return created;
  },

  changeReport(id: string, expected: ReportCard["status"], next: ReportCard["status"], actorId: string) {
    const data = list();
    const report = data.reports.find((entry) => entry.id === id);
    if (!report || report.status !== expected) throw new Error("Ce bulletin a changé. Rechargez la page.");
    const timestamp = new Date().toISOString();
    if (next === "validated" && report.status === "draft") {
      report.validatedAt = timestamp;
      report.validatedBy = actorId;
    } else if (next === "published" && report.status === "validated") {
      if (data.reports.some((entry) => entry.scope.id === report.scope.id && entry.result.studentId === report.result.studentId
        && entry.status === "published" && entry.version > report.version)) throw new Error("Une version plus récente a déjà été publiée.");
      report.publishedAt = timestamp;
      report.publishedBy = actorId;
    } else throw new Error("Ce changement de statut est indisponible.");
    report.status = next;
    write(data, actorId, report.result.studentId, "Bulletin " + reportStatuses[next].toLocaleLowerCase("fr") + " · V" + report.version);
    return report;
  },
};
