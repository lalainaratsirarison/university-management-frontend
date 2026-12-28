import { targetRoster } from "../academic-structure/assignmentCapacity";
import { mockAcademicStructure } from "../academic-structure/mockAcademicStructure";
import { mockAudit } from "../audit/mockAudit";
import { mockReferences } from "../references/mockReferences";
import { isDay } from "../scheduling/scheduleModels";
import { mockStudents } from "../students/mockStudents";
import { mockOffers } from "../teaching/mockOffers";
import { scopeKey } from "../teaching/offerModels";
import { evaluationStatuses, evaluationTransitions, isReleased, scoreLabel, validateGrade, type Evaluation, type EvaluationEvent,
  type EvaluationInput, type EvaluationStatus, type GradeInput, type GradeRow } from "./evaluationModels";

const key = "inedit.admin.demo.evaluations.v1";
const fixture = (): Evaluation[] => {
  const offer = mockOffers.list().find(({ id }) => id === "COURS-0001");
  if (!offer) return [];
  return [{ id: "EVAL-0001", revision: 1, status: "draft", offerId: offer.id, activityId: "", targetKey: "",
    type: "DEVOIR", typeLabel: "Devoir", title: "Algorithmique · Contrôle continu", description: "Exercices de raisonnement et de programmation.",
    date: "2026-10-05", maxScore: 20, passingScore: 10, coefficient: 1, yearId: offer.yearId,
    period: offer.periodLabel, subjectId: offer.subjectId, subject: offer.subjectLabel, program: offer.programLabel, level: offer.levelLabel,
    targets: offer.targets, teachers: offer.team.map(({ name }) => name), rows: [], history: [] }];
};

function list(): Evaluation[] {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) as Evaluation[] : fixture();
}

export function evaluationOffers() {
  return mockOffers.list().filter(({ status }) => status === "open" || status === "running" || status === "completed");
}

export function evaluationTypes() {
  return mockReferences.list().filter(({ category, active }) => category === "evaluation" && active).sort((a, b) => a.order - b.order);
}

export function evaluationRoster(targets: Evaluation["targets"]) {
  return targetRoster(mockAcademicStructure.list(), mockStudents.list(), targets);
}

function auditEvent(actorId: string, action: string, detail: string, grade?: Pick<EvaluationEvent, "studentId" | "before" | "after">): EvaluationEvent {
  return { id: crypto.randomUUID(), at: new Date().toISOString(), actorId, action, detail, ...grade };
}

function requireItem(evaluations: Evaluation[], id: string, revision: number) {
  const item = evaluations.find((entry) => entry.id === id);
  if (!item) throw new Error("Évaluation introuvable.");
  if (item.revision !== revision) throw new Error("Cette évaluation a été modifiée. Rouvrez la page pour charger la dernière version.");
  return item;
}

function persist(list: Evaluation[], item: Evaluation, actorId: string, action: string, detail: string, changes: EvaluationEvent[] = []) {
  if (changes.length) item.history.unshift(...changes);
  else item.history.unshift(auditEvent(actorId, action, detail));
  item.revision++;
  localStorage.setItem(key, JSON.stringify(list));
  mockAudit.record({ action: "EVALUATION_UPDATED", actorId, outcome: "recorded", target: item.title, detail: item.id + " · " + action + " · " + detail });
  return item;
}

function settings(input: EvaluationInput, old?: Evaluation) {
  const offer = evaluationOffers().find(({ id }) => id === input.offerId);
  const type = evaluationTypes().find(({ code }) => code === input.type);
  if (!offer || (!type && (!old || input.type !== old.type))) throw new Error("Choisissez un enseignement et un type d’évaluation actifs.");
  const targets = input.targetKey ? offer.targets.filter((target) => scopeKey(target) === input.targetKey) : offer.targets;
  if (!targets.length || (input.activityId && !offer.activities.some(({ id }) => id === input.activityId))) {
    throw new Error("Vérifiez l’activité et le public de l’enseignement.");
  }
  if (!isDay(input.date) || input.date < offer.start || input.date > offer.end) {
    throw new Error("Choisissez une date comprise dans le semestre de l’enseignement.");
  }
  if (!Number.isFinite(input.maxScore) || input.maxScore <= 0 || input.maxScore > 1000
    || !Number.isFinite(input.passingScore) || input.passingScore < 0 || input.passingScore > input.maxScore
    || !Number.isFinite(input.coefficient) || input.coefficient < 0.01 || input.coefficient > 100) {
    throw new Error("Vérifiez le barème, la note de passage et le coefficient.");
  }
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title || title.length > 120 || description.length > 500) throw new Error("Vérifiez la longueur du titre et de la description.");
  return { ...input, title, description, typeLabel: type?.label ?? old!.typeLabel, targets, yearId: offer.yearId, period: offer.periodLabel,
    subjectId: offer.subjectId, subject: offer.subjectLabel, program: offer.programLabel, level: offer.levelLabel,
    teachers: offer.team.map(({ name }) => name) };
}

function saveGradeRows(item: Evaluation, inputs: GradeInput[], actorId: string, action: string, reason?: string) {
  const allowed = new Map(item.rows.map((row) => [row.studentId, row]));
  const byId = new Map(inputs.map((input) => [input.studentId, input]));
  if (byId.size !== inputs.length || inputs.some(({ studentId }) => !allowed.has(studentId))) {
    throw new Error("Chaque matricule doit appartenir au public et apparaître une seule fois.");
  }
  const changes: EvaluationEvent[] = [];
  item.rows = item.rows.map((previous) => {
    const input = byId.get(previous.studentId);
    if (!input) return previous;
    const problem = validateGrade(input, item.maxScore);
    if (problem) throw new Error(previous.name + " · " + problem);
    const normalizedScore = input.rawScore === null ? null : input.rawScore * 20 / item.maxScore;
    const comment = input.comment.trim();
    if (input.status === previous.status && input.rawScore === previous.rawScore && comment === previous.comment) return previous;
    const updated: GradeRow = { ...previous, ...input, comment, normalizedScore };
    function snapshot({ studentId, status, rawScore, comment }: GradeInput): GradeInput { return { studentId, status, rawScore, comment }; }
    changes.push(auditEvent(actorId, action,
      previous.name + " · " + scoreLabel(previous, item.maxScore) + " → " + scoreLabel(updated, item.maxScore) + (reason ? " · " + reason : ""),
      { studentId: previous.studentId, before: snapshot(previous), after: snapshot(updated) }));
    return updated;
  });
  return changes;
}

export function releasedGrades(studentId: string, yearId: string) {
  return list().flatMap((evaluation) => {
    if (!isReleased(evaluation) || evaluation.yearId !== yearId) return [];
    const grade = evaluation.rows.find((row) => row.studentId === studentId);
    return grade ? [{ evaluation, grade }] : [];
  }).sort((a, b) => b.evaluation.date.localeCompare(a.evaluation.date));
}

export const mockEvaluations = {
  list,
  reset() { localStorage.removeItem(key); },

  create(input: EvaluationInput, actorId: string) {
    const entries = list();
    const data = settings(input);
    const counter = Math.max(0, ...entries.map(({ id }) => Number(id.slice(5)))) + 1;
    const item: Evaluation = { ...data, id: "EVAL-" + String(counter).padStart(4, "0"), revision: 0, status: "draft", rows: [], history: [] };
    return persist([item, ...entries], item, actorId, "Évaluation créée", data.subject + " · " + data.yearId);
  },

  update(id: string, revision: number, input: EvaluationInput, actorId: string) {
    const entries = list();
    const item = requireItem(entries, id, revision);
    if (item.status !== "draft") throw new Error("Les paramètres ne sont modifiables qu’en brouillon.");
    Object.assign(item, settings(input, item));
    return persist(entries, item, actorId, "Évaluation modifiée", "Paramètres du brouillon");
  },

  transition(id: string, revision: number, next: EvaluationStatus, actorId: string, reason = "") {
    const entries = list();
    const item = requireItem(entries, id, revision);
    const allowed: readonly EvaluationStatus[] = evaluationTransitions[item.status];
    if (!allowed.includes(next)) throw new Error("Ce changement d’état est indisponible.");
    if (next === "entry" && item.status === "draft") {
      const current = settings(item, item);
      const roster = evaluationRoster(current.targets);
      if (!roster.length) throw new Error("Aucun étudiant inscrit dans le public de cette évaluation.");
      Object.assign(item, current);
      item.rows = roster.map((row) => ({ ...row, status: "pending", rawScore: null, normalizedScore: null, comment: "" }));
    }
    if ((next === "review" || next === "validated" || next === "published") &&
      (!item.rows.length || item.rows.some(({ status }) => status === "pending"))) {
      throw new Error("Renseignez chaque étudiant avant la vérification ou la publication.");
    }
    if ((next === "cancelled" || (next === "entry" && item.status !== "draft")) && (!reason.trim() || reason.length > 200)) {
      throw new Error("Renseignez le motif du changement.");
    }
    item.status = next;
    return persist(entries, item, actorId, "État de l’évaluation", evaluationStatuses[next] + (reason.trim() ? " · " + reason.trim() : ""));
  },

  saveGrades(id: string, revision: number, rows: GradeInput[], actorId: string, imported = false) {
    const entries = list();
    const item = requireItem(entries, id, revision);
    if (item.status !== "entry") throw new Error("La saisie est en lecture seule pour cet état.");
    const action = imported ? "Note importée" : "Note saisie";
    const changes = saveGradeRows(item, rows, actorId, action);
    return changes.length ? persist(entries, item, actorId, action, changes.length + " résultat(s) mis à jour", changes) : item;
  },

  receiveExamGrades(id: string, source: { id: string; label: string; maxScore: number },
    rows: (GradeInput & { name: string })[], actorId: string) {
    const entries = list();
    const item = entries.find((entry) => entry.id === id);
    if (!item) throw new Error("Évaluation introuvable.");
    if (item.examTransfers?.[source.id]) return item;
    if (item.status !== "draft" && item.status !== "entry") throw new Error("Remettez l’évaluation en saisie avant la transmission.");
    if (item.maxScore !== source.maxScore) throw new Error("Le barème de l’évaluation a changé depuis la préparation des copies.");
    if (!rows.length || rows.some(({ status }) => status === "pending")) throw new Error("Toutes les copies doivent disposer d’un résultat définitif.");
    if (item.status === "draft") {
      const current = settings(item, item);
      Object.assign(item, current);
      item.rows = evaluationRoster(current.targets).map((entry) => ({ ...entry, status: "pending", rawScore: null, normalizedScore: null, comment: "" }));
    }
    const byId = new Map(item.rows.map((row) => [row.studentId, row]));
    const transferred = new Set(Object.values(item.examTransfers ?? {}).flatMap(({ studentIds }) => studentIds));
    for (const row of rows) {
      const previous = byId.get(row.studentId);
      if (transferred.has(row.studentId) || (previous && previous.status !== "pending")) {
        throw new Error("Un résultat est déjà renseigné pour " + (previous?.name ?? row.name) + ".");
      }
      if (!previous) {
        item.rows.push({ studentId: row.studentId, name: row.name, status: "pending", rawScore: null, normalizedScore: null, comment: "" });
      }
    }
    // Les candidats admis à titre exceptionnel proviennent de la liste validée de l’épreuve.
    const action = "Résultat transmis depuis l’épreuve";
    const changes = saveGradeRows(item, rows.map(({ studentId, status, rawScore, comment }) => ({ studentId, status, rawScore, comment })), actorId, action, source.label);
    item.status = "entry";
    item.examTransfers = { ...item.examTransfers, [source.id]: { studentIds: rows.map(({ studentId }) => studentId), at: new Date().toISOString() } };
    return persist(entries, item, actorId, action, source.label + " · " + rows.length + " résultat(s)", changes);
  },

  correct(id: string, revision: number, row: GradeInput, reason: string, actorId: string) {
    const entries = list();
    const item = requireItem(entries, id, revision);
    if (!isReleased(item) || row.status === "pending" || !reason.trim() || reason.length > 200) {
      throw new Error("Choisissez un résultat définitif et renseignez le motif de correction.");
    }
    const changes = saveGradeRows(item, [row], actorId, "Correction exceptionnelle", reason.trim());
    if (!changes.length) throw new Error("Le résultat est inchangé.");
    return persist(entries, item, actorId, "Correction exceptionnelle", changes[0].detail, changes);
  },
};
