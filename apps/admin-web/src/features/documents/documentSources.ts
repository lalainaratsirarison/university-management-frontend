import { academicDate } from "../academic-years/mockAcademicYears";
import { formatMark, justified } from "../attendance/attendanceModels";
import { mockAttendance } from "../attendance/mockAttendance";
import { scoreFormat } from "../evaluations/evaluationModels";
import { mockExams } from "../exams/mockExams";
import { formatMoney } from "../finance/financeModels";
import { paymentMethods, paymentStatuses, postedPayment } from "../finance/ledgerModels";
import { mockFinance } from "../finance/mockFinance";
import { mockResults, publishedReports } from "../results/mockResults";
import { decisions, type ReportCard } from "../results/resultModels";
import { enrolledLevel } from "../students/models";
import { mockStudents } from "../students/mockStudents";
import type { LinkInput } from "./mockDocuments";
import type { GeneratedKind, RenderLine } from "./templateModels";

export interface DocumentSourceAccess {
  canReadStudents: boolean; canReadEvaluations: boolean; canReadFinance: boolean; canReadExams: boolean; canReadAttendance: boolean;
}

export interface DocumentSource {
  id: string; label: string; holder: string; reference: string; to: string; revision: string; links: LinkInput[]; lines: RenderLine[];
}

const row = (value: string): RenderLine => ({ kind: "row", value });
const section = (value: string): RenderLine => ({ kind: "section", value });
const studentOwner = (id: string): LinkInput => ({ type: "student", id, role: "owner" });
const campusOwner: LinkInput = { type: "institution", id: "inedit", role: "owner" };
const score = (value: number | null) => value === null ? "—" : scoreFormat.format(value) + " / 20";

function reportLines(report: ReportCard): RenderLine[] {
  const { scope, result } = report;
  return [
    section(scope.program + " · " + scope.period + " · " + scope.year),
    row("Niveau " + scope.level + " · " + scope.cohort + " · Bulletin V" + report.version),
    row("Moyenne " + score(result.average) + " · Crédits " + result.acquired + " / " + result.credits
      + (result.decision ? " · " + decisions[result.decision] : "")),
    ...result.units.flatMap((unit) => [section(unit.title + " · " + score(unit.average)),
      ...result.subjects.filter(({ unitId }) => unitId === unit.id)
        .map((subject) => row(subject.title + " · " + score(subject.average) + " · " + subject.credits + " crédit(s)"))]),
    ...(result.comment ? [row("Observation · " + result.comment)] : []),
  ];
}

export function allowedSources(access: DocumentSourceAccess): GeneratedKind[] {
  const kinds: GeneratedKind[] = [];
  if (access.canReadStudents) kinds.push("enrollment");
  if (access.canReadEvaluations) kinds.push("bulletin", "transcript", "jury");
  if (access.canReadFinance) kinds.push("invoice", "receipt");
  if (access.canReadExams) kinds.push("notice");
  if (access.canReadAttendance) kinds.push("attendance");
  return kinds;
}

export function documentSources(kind: GeneratedKind, access: DocumentSourceAccess): DocumentSource[] {
  if (!allowedSources(access).includes(kind)) return [];
  if (kind === "enrollment") return mockStudents.list().filter(({ status }) => status !== "suspended").flatMap((student) =>
    student.enrollments.filter(({ status }) => status === "active" || status === "completed").map((item) => {
      const id = student.id + "|" + item.year;
      return { id, holder: student.name, reference: student.id, label: student.name + " · " + item.year, to: "/etudiants/" + student.id,
        revision: JSON.stringify([student.name, item.program, enrolledLevel(item), item.date, item.group]), links: [{ type: "enrollment", id, role: "owner" }],
        lines: [section("Inscription universitaire"), row("Étudiant · " + student.name + " · " + student.id), row("Année · " + item.year),
          row("Formation · " + item.program + " · " + enrolledLevel(item)), row("Inscription enregistrée le " + academicDate(item.date)),
          ...(item.group ? [row("Groupe · " + item.group)] : [])] };
    }));
  if (kind === "bulletin") return mockResults.list().reports.filter(({ status }) => status === "published").map((report) => ({
    id: report.id, label: report.result.name + " · " + report.scope.period + " · V" + report.version, holder: report.result.name,
    reference: report.result.studentId, to: "/bulletins/" + report.id, revision: String(report.version), links: [studentOwner(report.result.studentId)],
    lines: [row("Étudiant · " + report.result.name + " · " + report.result.studentId), ...reportLines(report)],
  }));
  if (kind === "transcript") {
    const studentIds = new Set(mockResults.list().reports.filter(({ status }) => status === "published").map(({ result }) => result.studentId));
    return [...studentIds].map((id) => {
      const reports = publishedReports(id);
      const name = reports.at(-1)!.result.name;
      return { id, holder: name, label: name + " · " + id, reference: id, to: "/bulletins/releves/" + id,
        revision: JSON.stringify(reports.map((item) => [item.id, item.version])), links: [studentOwner(id)],
        lines: [row("Étudiant · " + name + " · " + id), ...reports.flatMap(reportLines)] };
    });
  }
  if (kind === "jury") return mockResults.list().juries.filter(({ status }) => status === "published").map((item) => ({
    id: item.id, holder: item.scope.cohort, reference: "Jury V" + item.version, label: item.scope.cohort + " · " + item.scope.period + " · " + item.scope.year,
    to: "/jurys/" + item.id, revision: String(item.revision), links: [campusOwner],
    lines: [section("Délibération · " + item.scope.program + " · " + item.scope.period + " · " + item.scope.year),
      row("Promotion · " + item.scope.cohort + " · Membres · " + item.members),
      ...item.rows.map((result) => row(result.name + " · " + result.studentId + " · " + score(result.average) + " · "
        + (result.decision ? decisions[result.decision] : "—") + (result.comment ? " · " + result.comment : "")))],
  }));
  if (kind === "invoice") return mockFinance.list().invoices.filter(({ status, number }) => status === "issued" && number).map((item) => ({
    id: item.id, holder: item.studentName, reference: item.number!, label: item.number + " · " + item.studentName, to: "/finance/factures/" + item.id,
    revision: String(item.revision), links: [{ type: "invoice", id: item.id, role: "owner" }],
    lines: [row("Étudiant · " + item.studentName + " · " + item.studentId), row("Année · " + item.year + " · Échéance · " + academicDate(item.dueDate)),
      section("Détail des frais"), ...item.lines.map((line) => row(line.chargeCode + " · " + line.label + " · " + line.quantity + " × "
        + formatMoney(line.unit, item.currency) + " · Total " + formatMoney(line.total, item.currency))),
      row("Total facturé · " + formatMoney(item.lines.reduce((sum, line) => sum + line.total, 0), item.currency))],
  }));
  if (kind === "receipt") {
    const data = mockFinance.list();
    return data.receipts.flatMap((item): DocumentSource[] => {
      const payment = data.payments.find((entry) => entry.id === item.paymentId && postedPayment(entry));
      if (!payment) return [];
      return [{ id: item.id, label: item.number + " · " + payment.studentName, holder: payment.studentName, reference: item.number,
        to: "/finance/recus/" + item.id, revision: payment.status, links: [{ type: "payment", id: payment.id, role: "owner" }],
        lines: [row("Étudiant · " + payment.studentName + " · " + payment.studentId),
          row("Paiement · " + payment.number + " · " + academicDate(payment.date) + " · " + paymentMethods[payment.method]),
          row("Montant initial · " + formatMoney(payment.amount, payment.currency) + " · " + paymentStatuses[payment.status]),
          section("Affectations à l’émission"),
          ...item.lines.map((line) => row(line.chargeCode + " · " + line.label + " · " + formatMoney(line.amount, payment.currency))),
          ...(item.unallocated ? [row("Crédit à l’émission · " + formatMoney(item.unallocated, payment.currency))] : [])] }];
    });
  }
  if (kind === "notice") {
    const data = mockExams.list();
    return data.papers.filter(({ status }) => status === "published").flatMap((paper) => {
      const exam = data.exams.find(({ id }) => id === paper.examId);
      const session = data.sessions.find(({ id }) => id === exam?.sessionId);
      if (!session || session.noticePolicy === "disabled" || session.status === "cancelled") return [];
      return paper.notices.filter((item) => item.status === "published" && item.version === paper.version).map((item): DocumentSource => ({
        id: item.id, holder: item.name, reference: item.studentId, label: item.name + " · " + item.paper,
        to: "/examens/epreuves/" + paper.id + "/convocations/" + item.id, revision: String(item.version),
        links: [studentOwner(item.studentId), { type: "exam", id: paper.id, role: "source" }],
        lines: [row("Candidat · " + item.name + " · " + item.studentId), section(item.exam), row(item.paper + " · " + item.subject),
          row("Date · " + academicDate(item.date) + " · " + item.start + " – " + item.end),
          row("Salle · " + item.room + " · " + item.location + " · Place " + item.seat), ...(item.instructions ? [row(item.instructions)] : [])],
      }));
    });
  }
  const attendance = mockAttendance.list();
  return attendance.sheets.filter((item) => item.status === "validated" && (!item.examPaperId || access.canReadExams)).map((item) => ({
    id: item.occurrence.id, holder: item.occurrence.subject, reference: item.occurrence.id,
    label: item.occurrence.subject + " · " + academicDate(item.occurrence.date),
    to: item.examPaperId ? "/examens/epreuves/" + item.examPaperId + "/emargement" : "/presences/seances/" + item.occurrence.id,
    revision: JSON.stringify([item.version, item.events[0]?.id]), links: item.examPaperId ? [{ type: "exam", id: item.examPaperId, role: "owner" }] : [campusOwner],
    lines: [section(item.occurrence.subject), row(academicDate(item.occurrence.date) + " · " + item.occurrence.start + " – " + item.occurrence.end),
      ...item.rows.map((grade) => row(grade.name + " · " + grade.studentId + " · " +
        (justified(attendance.proofs, item.occurrence.id, grade) ? "Absence justifiée" : formatMark(grade))))],
  }));
}
