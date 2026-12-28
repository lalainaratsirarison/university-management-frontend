import { justified } from "../attendance/attendanceModels";
import { mockAttendance } from "../attendance/mockAttendance";
import { scoreLabel, validateGrade, type GradeInput } from "../evaluations/evaluationModels";
import { mockEvaluations } from "../evaluations/mockEvaluations";
import { mockTeachers } from "../teachers/mockTeachers";
import { teacherName } from "../teachers/teacherModels";
import { examAttendance } from "./examAttendance";
import { activeCandidates, type ExamPaper } from "./examModels";
import { copyStatuses, incidentDecisions, incidentTypes, severities, type ExamCollection, type ExamCopy, type IncidentInput } from "./examExecutionModels";
import { mockExams } from "./mockExams";

const timestamp = () => new Date().toISOString();

function description(value: string, max: number) {
  const text = value.trim();
  if (!text || text.length > max) throw new Error("Renseignez un motif ou une description de " + max + " caractères maximum.");
  return text;
}

function editableCollection(paper: ExamPaper) {
  if (!paper.collection || paper.collection.reviewed || paper.collection.transmitted) {
    throw new Error("Les copies sont en consultation. Rouvrez les corrections depuis leur validation.");
  }
  return paper.collection;
}

function findCopy(collection: ExamCollection, code: string) {
  const copy = collection.copies.find((item) => item.code === code);
  if (!copy) throw new Error("Cette copie est introuvable.");
  return copy;
}

export function executionEvaluations(paper: ExamPaper) {
  return mockEvaluations.list().filter((item) => item.offerId === paper.offerId && item.yearId === paper.yearId
    && (!item.targetKey || item.targetKey === paper.targetKey) && (item.status === "draft" || item.status === "entry"));
}

export const mockExamExecution = {
  report(id: string, revision: number, input: IncidentInput, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      if (!Object.hasOwn(incidentTypes, input.type) || !Object.hasOwn(severities, input.severity)) throw new Error("Vérifiez le type et la gravité.");
      if (input.roomId && !paper.rooms.some(({ roomId }) => roomId === input.roomId)) throw new Error("Choisissez une salle de l’épreuve.");
      const candidate = activeCandidates(paper).find(({ studentId }) => studentId === input.studentId);
      if (input.studentId && (!candidate || (input.roomId && candidate.roomId !== input.roomId))) {
        throw new Error("Choisissez un candidat affecté à la salle de l’incident.");
      }
      const incident = { ...input, roomId: input.roomId || candidate?.roomId || "", description: description(input.description, 1000),
        id: crypto.randomUUID(), actorId, at: timestamp() };
      paper.incidents = [incident, ...(paper.incidents ?? [])];
      return "Incident déclaré · " + incidentTypes[input.type] + " · " + severities[input.severity];
    });
  },

  resolve(id: string, revision: number, incidentId: string, decision: keyof typeof incidentDecisions, detail: string, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      const incident = paper.incidents?.find((entry) => entry.id === incidentId);
      if (!incident || incident.resolution || !Object.hasOwn(incidentDecisions, decision)) throw new Error("Choisissez un incident ouvert et une décision.");
      incident.resolution = { decision, detail: description(detail, 500), actorId, at: timestamp() };
      return "Incident traité · " + incidentDecisions[decision] + " · " + incident.resolution.detail;
    });
  },

  prepareCopies(id: string, revision: number, evaluationId: string, correctorId: string, anonymous: boolean, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      if (paper.collection) throw new Error("Les copies sont déjà préparées.");
      const roll = examAttendance(id);
      if (roll?.status !== "validated" || roll.version !== paper.version) throw new Error("Validez l’émargement avant de préparer les copies.");
      const evaluation = executionEvaluations(paper).find((entry) => entry.id === evaluationId);
      const corrector = mockTeachers.list().teachers.find(({ id: teacherId, status }) => teacherId === correctorId && status === "active");
      if (!evaluation || !corrector) throw new Error("Sélectionnez une évaluation modifiable liée à cet enseignement et un correcteur actif.");
      const taken = new Set(mockExams.list().papers.flatMap((other) => other.collection?.copies.map(({ code }) => code) ?? []));
      const copies = activeCandidates(paper).map(({ studentId }): ExamCopy => {
        let code: string;
        do {
          code = "EXM-" + crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
        } while (taken.has(code));
        taken.add(code);
        return { studentId, code, status: "pending" };
      });
      paper.evaluationId = evaluation.id;
      paper.collection = { anonymous, corrector: { id: corrector.id, name: teacherName(corrector) }, evaluationId, maxScore: evaluation.maxScore, copies };
      return copies.length + " copies préparées · " + (anonymous ? "Correction par code anonyme" : "Correction nominative") + " · " + teacherName(corrector);
    });
  },

  recordReceipt(id: string, revision: number, code: string, status: Exclude<ExamCopy["status"], "pending">, detail: string, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      const copy = findCopy(editableCollection(paper), code);
      const reason = detail.trim();
      if (!Object.hasOwn(copyStatuses, status) || reason.length > 240 || (status !== "received" && !reason)) {
        throw new Error("Indiquez un statut et motivez les cas particuliers.");
      }
      if (copy.grade) throw new Error("Une correction est déjà saisie pour cette copie.");
      const before = copyStatuses[copy.status];
      copy.status = status;
      copy.receipt = { detail: reason, at: timestamp(), actorId };
      return "Réception · " + code + " · " + before + " → " + copyStatuses[status] + (reason ? " · " + reason : "");
    });
  },

  recordGrade(id: string, revision: number, code: string, input: Omit<GradeInput, "studentId">, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      const collection = editableCollection(paper);
      const copy = findCopy(collection, code);
      if (copy.status === "pending" || input.status === "pending") throw new Error("Choisissez un résultat définitif après avoir enregistré la réception.");
      if (copy.status === "received" && input.status !== "scored") throw new Error("Une copie remise doit recevoir une note.");
      const data = mockAttendance.list();
      const sheet = data.sheets.find(({ examPaperId }) => examPaperId === id);
      const mark = sheet?.rows.find(({ studentId }) => studentId === copy.studentId);
      if ((input.status === "absent" || input.status === "justified") && mark?.status !== "absent") {
        throw new Error("Ce candidat n’est pas absent sur la feuille d’émargement.");
      }
      if (input.status === "absent" && sheet && mark && justified(data.proofs, sheet.occurrence.id, mark)) {
        throw new Error("Le justificatif a été accepté. Choisissez une absence justifiée.");
      }
      if (copy.status !== "received" && !input.comment.trim()) throw new Error("Motivez le résultat pour une copie non remise, perdue ou annulée.");
      const result = { ...input, studentId: copy.studentId };
      const problem = validateGrade(result, collection.maxScore);
      if (problem) throw new Error(problem);
      const previous = copy.grade ? scoreLabel({ ...copy.grade, studentId: copy.studentId }, collection.maxScore) + " → " : "";
      copy.grade = { ...input, comment: input.comment.trim(), actorId, at: timestamp() };
      return "Correction enregistrée · " + code + " · " + previous + scoreLabel(result, collection.maxScore) + " · " + collection.corrector.name;
    });
  },

  review(id: string, revision: number, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      const collection = editableCollection(paper);
      if (collection.copies.some(({ grade }) => !grade)) throw new Error("Saisissez un résultat pour chaque candidat avant validation.");
      collection.reviewed = { actorId, at: timestamp() };
      return "Corrections validées";
    });
  },

  reopen(id: string, revision: number, reason: string, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      if (!paper.collection?.reviewed || paper.collection.transmitted) throw new Error("Cette correction ne peut pas être rouverte.");
      delete paper.collection.reviewed;
      return "Corrections rouvertes · " + description(reason, 240);
    });
  },

  transfer(id: string, revision: number, actorId: string) {
    return mockExams.updateExecution(id, revision, actorId, (paper) => {
      const collection = paper.collection;
      if (!collection?.reviewed || collection.transmitted) throw new Error("Validez d’abord les corrections.");
      const current = mockEvaluations.list().find(({ id: evaluationId }) => evaluationId === collection.evaluationId);
      if (!current || current.offerId !== paper.offerId || current.yearId !== paper.yearId
        || (current.targetKey && current.targetKey !== paper.targetKey)) {
        throw new Error("L’évaluation associée ne correspond plus à cette épreuve.");
      }
      const data = mockAttendance.list();
      const roll = data.sheets.find(({ examPaperId, version }) => examPaperId === id && version === paper.version);
      if (roll?.status !== "validated") throw new Error("Validez l’émargement avant la transmission.");
      const roster = new Map(activeCandidates(paper).map(({ studentId, name }) => [studentId, name]));
      const marks = collection.copies.map(({ studentId, grade }) => {
        const name = roster.get(studentId);
        if (!name || !grade) throw new Error("Un résultat ou un candidat manque dans la liste validée.");
        const mark = roll.rows.find((entry) => entry.studentId === studentId);
        if ((grade.status === "absent" || grade.status === "justified") && mark?.status !== "absent") {
          throw new Error("L’émargement a changé. Rouvrez les corrections avant de transmettre.");
        }
        if (grade.status === "absent" && mark && justified(data.proofs, roll.occurrence.id, mark)) {
          throw new Error("Un justificatif a été accepté. Rouvrez les corrections avant de transmettre.");
        }
        return { studentId, name, status: grade.status, rawScore: grade.rawScore, comment: grade.comment };
      });
      mockEvaluations.receiveExamGrades(collection.evaluationId, { id: paper.id, label: paper.label, maxScore: collection.maxScore }, marks, actorId);
      collection.transmitted = { actorId, at: timestamp() };
      return marks.length + " résultats transmis à " + collection.evaluationId + " · Réassociation des copies auditée";
    });
  },
};
