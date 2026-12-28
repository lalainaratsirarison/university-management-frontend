import { enrollmentYears, initialAcademicYear, mockAcademicYears } from "../academic-years/mockAcademicYears";
import { mockAudit } from "../audit/mockAudit";
import { mockAttendance } from "../attendance/mockAttendance";
import { evaluationOffers, evaluationRoster, mockEvaluations } from "../evaluations/mockEvaluations";
import { mockReferences } from "../references/mockReferences";
import { mockSchedule } from "../scheduling/mockSchedule";
import { isClock, isDay } from "../scheduling/scheduleModels";
import { mockStudents } from "../students/mockStudents";
import { mockTeachers } from "../teachers/mockTeachers";
import { teacherName } from "../teachers/teacherModels";
import { scopeKey, type TeachingOffer } from "../teaching/offerModels";
import { examIssues } from "./examConflicts";
import { activeCandidates, noticePolicies, sessionStatuses, sessionTransitions, type Exam, type ExamData, type ExamPaper,
  type ExamPeriod, type ExamRoom, type ExamSession, type ExamSessionStatus, type PaperInput, type SessionInput } from "./examModels";

const key = "inedit.admin.demo.exams.v1";
const seed: ExamData = {
  sessions: [{ id: "SESSION-S1", code: "SESSION-S1", label: "Session ordinaire du semestre 1", type: "NORMALE", typeLabel: "Session normale",
    yearId: initialAcademicYear, start: "2027-01-18", end: "2027-01-29", description: "Session de démonstration", status: "draft",
    noticePolicy: "optional", revision: 1, periods: [{ id: "PER-S1", label: "Période principale", start: "2027-01-18", end: "2027-01-29" }] }],
  exams: [{ id: "EXAM-S1", sessionId: "SESSION-S1", periodId: "PER-S1", code: "EXAM-S1", label: "Examens du premier semestre", description: "" }],
  papers: [],
};

function list(): ExamData {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) as ExamData : structuredClone(seed);
}

function write(data: ExamData, actorId: string, target: string, detail: string) {
  localStorage.setItem(key, JSON.stringify(data));
  mockAudit.record({ action: "EXAM_UPDATED", actorId, outcome: "recorded", target, detail });
}

const identity = () => crypto.randomUUID();

function required(value: string, max: number, message: string) {
  const result = value.trim();
  if (!result || result.length > max) throw new Error(message);
  return result;
}

function range(start: string, end: string, parent: Pick<ExamPeriod, "start" | "end">, message: string) {
  if (!isDay(start) || !isDay(end) || start > end || start < parent.start || end > parent.end) throw new Error(message);
}

function identifier(value: string, entries: readonly { code: string }[]) {
  const code = value.trim().toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9-]{0,23}$/.test(code)) throw new Error("Utilisez un code de 1 à 24 caractères avec des lettres, chiffres et tirets.");
  if (entries.some((item) => item.code === code)) throw new Error("Ce code est déjà utilisé.");
  return code;
}

function sessionFor(data: ExamData, id: string) {
  const session = data.sessions.find((item) => item.id === id);
  if (!session) throw new Error("Session introuvable.");
  return session;
}

function examFor(data: ExamData, id: string) {
  const exam = data.exams.find((item) => item.id === id);
  if (!exam) throw new Error("Examen introuvable.");
  const session = sessionFor(data, exam.sessionId);
  const period = session.periods.find(({ id: periodId }) => periodId === exam.periodId);
  if (!period) throw new Error("Période d’examen introuvable.");
  return { exam, session, period };
}

function paperDetails(data: ExamData, id: string) {
  const paper = data.papers.find((item) => item.id === id);
  if (!paper) throw new Error("Épreuve introuvable.");
  return { paper, ...examFor(data, paper.examId) };
}

function paperFor(data: ExamData, id: string, revision: number, allowed: ExamPaper["status"][]) {
  const paper = data.papers.find((item) => item.id === id);
  if (!paper || paper.revision !== revision) throw new Error("Cette épreuve a changé. Rechargez la page.");
  if (!allowed.includes(paper.status)) throw new Error("Action indisponible dans cet état.");
  const { exam, session, period } = examFor(data, paper.examId);
  if (["cancelled", "archived", "validated", "ended"].includes(session.status)) throw new Error("Cette session est en consultation.");
  return { paper, exam, session, period };
}

function savePaper(data: ExamData, paper: ExamPaper, actorId: string, action: string) {
  paper.revision++;
  paper.history.unshift({ id: identity(), action, actorId, at: new Date().toISOString() });
  write(data, actorId, paper.label, action);
  return paper;
}

export function examSessionTypes() {
  return mockReferences.list().filter(({ category, active }) => category === "exam-session" && active).sort((a, b) => a.order - b.order);
}

export function examOffers(yearId: string) {
  return evaluationOffers().filter((item) => item.yearId === yearId);
}

export function linkedEvaluations(offer: TeachingOffer | undefined, targetKey: string) {
  return offer ? mockEvaluations.list().filter((evaluation) => evaluation.offerId === offer.id && evaluation.status !== "cancelled"
    && (!evaluation.targetKey || evaluation.targetKey === targetKey)) : [];
}

function paperSettings(input: PaperInput, session: ExamSession, period: ExamPeriod) {
  const offer = examOffers(session.yearId).find(({ id }) => id === input.offerId);
  const targets = offer?.targets.filter((target) => !input.targetKey || scopeKey(target) === input.targetKey) ?? [];
  if (!offer || !targets.length) throw new Error("Sélectionnez un enseignement et un public de la session.");
  if (input.evaluationId && !linkedEvaluations(offer, input.targetKey).some(({ id }) => id === input.evaluationId)) {
    throw new Error("Cette évaluation ne correspond plus à l’enseignement ou au public sélectionné.");
  }
  range(input.date, input.date, period, "Choisissez une date comprise dans la période d’examen.");
  if (!isClock(input.start) || !isClock(input.end) || input.start >= input.end) throw new Error("L’heure de fin doit suivre l’heure de début.");
  const instructions = input.instructions.trim();
  if (instructions.length > 1000) throw new Error("Limitez les consignes à 1 000 caractères.");
  return { ...input, instructions, label: required(input.label, 120, "Renseignez un intitulé de 120 caractères maximum."),
    yearId: session.yearId, subject: offer.subjectLabel, targets, program: offer.programLabel, level: offer.levelLabel };
}

function cancelNotices(paper: ExamPaper) {
  paper.notices.forEach((notice) => { notice.status = "cancelled"; });
}

function invalidatePlacement(paper: ExamPaper) {
  for (const candidate of paper.candidates) {
    candidate.roomId = "";
    candidate.seat = null;
  }
}

export const mockExams = {
  list,
  reset() { localStorage.removeItem(key); },
  paperDetails(id: string) { return paperDetails(list(), id); },

  updateExecution(id: string, revision: number, actorId: string, operation: (paper: ExamPaper) => string) {
    const data = list();
    const { paper, session } = paperDetails(data, id);
    if (paper.revision !== revision || paper.status !== "published" || (session.status !== "running" && session.status !== "ended")) {
      throw new Error("Cette épreuve a changé ou son déroulement est en consultation.");
    }
    return savePaper(data, paper, actorId, operation(paper));
  },

  saveSession(input: SessionInput, actorId: string, current?: Pick<ExamSession, "id" | "revision">) {
    const data = list();
    const existing = current ? sessionFor(data, current.id) : undefined;
    if (existing && (existing.revision !== current?.revision || existing.status !== "draft")) throw new Error("Cette session n’est plus modifiable.");
    const year = mockAcademicYears.list().find(({ id }) => id === input.yearId && enrollmentYears().includes(id));
    const type = examSessionTypes().find(({ code }) => code === input.type);
    if (!year || (!type && existing?.type !== input.type) || !Object.hasOwn(noticePolicies, input.noticePolicy)) {
      throw new Error("Choisissez une année universitaire, un type de session et une politique de convocation valides.");
    }
    range(input.start, input.end, year, "Les dates doivent être comprises dans l’année universitaire.");
    if (existing?.periods.length && (existing.yearId !== input.yearId || existing.periods.some(({ start, end }) => start < input.start || end > input.end))) {
      throw new Error("Conservez l’année et des dates qui couvrent les périodes déjà créées.");
    }
    const code = existing?.code ?? identifier(input.code, data.sessions);
    const description = input.description.trim();
    if (description.length > 500) throw new Error("Limitez la description à 500 caractères.");
    const settings = { ...input, code, description, typeLabel: type?.label ?? existing!.typeLabel,
      label: required(input.label, 120, "Renseignez un intitulé de 120 caractères maximum.") };
    const session: ExamSession = existing ?? { ...settings, id: identity(), periods: [], status: "draft", revision: 0 };
    Object.assign(session, settings);
    session.revision++;
    if (!existing) data.sessions.unshift(session);
    write(data, actorId, session.label, existing ? "Session modifiée" : "Session créée");
    return session;
  },

  addPeriod(sessionId: string, revision: number, input: Omit<ExamPeriod, "id">, actorId: string) {
    const data = list();
    const session = sessionFor(data, sessionId);
    if (session.revision !== revision || !["draft", "planned"].includes(session.status)) throw new Error("Cette session a changé ou est en consultation.");
    range(input.start, input.end, session, "La période doit être comprise dans les dates de la session.");
    const label = required(input.label, 120, "Renseignez un intitulé de 120 caractères maximum.");
    if (session.periods.some((period) => period.label.toLocaleLowerCase("fr") === label.toLocaleLowerCase("fr"))) throw new Error("Une période porte déjà ce nom.");
    session.periods.push({ ...input, id: identity(), label });
    session.revision++;
    write(data, actorId, session.label, "Période ajoutée · " + label);
    return session;
  },

  addExam(sessionId: string, input: Omit<Exam, "id" | "sessionId">, actorId: string) {
    const data = list();
    const session = sessionFor(data, sessionId);
    if (!["draft", "planned", "open"].includes(session.status)) throw new Error("Cette session est en consultation.");
    if (!session.periods.some(({ id }) => id === input.periodId)) throw new Error("Choisissez une période de la session.");
    const label = required(input.label, 120, "Renseignez un intitulé de 120 caractères maximum.");
    const description = input.description.trim();
    if (description.length > 500) throw new Error("Limitez la description à 500 caractères.");
    const exam = { ...input, id: identity(), sessionId, code: identifier(input.code, data.exams), label, description };
    data.exams.unshift(exam);
    write(data, actorId, label, "Examen créé");
    return exam;
  },

  transitionSession(id: string, revision: number, status: ExamSessionStatus, actorId: string, reason = "") {
    const data = list();
    const session = sessionFor(data, id);
    const allowed: ExamSessionStatus[] = sessionTransitions[session.status];
    if (session.revision !== revision || !allowed.includes(status)) throw new Error("Ce changement d’état est indisponible.");
    const exams = data.exams.filter((exam) => exam.sessionId === id);
    const papers = data.papers.filter((paper) => exams.some((exam) => exam.id === paper.examId));
    if (status === "planned" && (!session.periods.length || !exams.length)) throw new Error("Ajoutez au moins une période et un examen.");
    if (status === "running" && !papers.some((paper) => paper.status === "published")) throw new Error("Publiez au moins une épreuve avant de démarrer.");
    if (status === "ended" && papers.some((paper) => paper.status === "draft" || paper.status === "ready")) {
      throw new Error("Publiez ou annulez les dernières épreuves avant de terminer la session.");
    }
    if (status === "ended") {
      const validated = new Set(mockAttendance.list().sheets.filter(({ status: sheetStatus }) => sheetStatus === "validated").map(({ examPaperId }) => examPaperId));
      if (papers.some((paper) => paper.status === "published" && !validated.has(paper.id))) throw new Error("Validez l’émargement de chaque épreuve publiée.");
    }
    if (status === "validated" && papers.some((paper) => paper.status === "published"
      && (!paper.collection?.transmitted || paper.incidents?.some(({ resolution }) => !resolution)))) {
      throw new Error("Traitez les incidents et transmettez les notes des épreuves publiées.");
    }
    const detail = status === "cancelled" ? required(reason, 240, "Renseignez le motif de l’annulation de la session.") : "";
    if (status === "cancelled") for (const paper of papers.filter((item) => item.status !== "cancelled")) {
      paper.status = "cancelled";
      paper.revision++;
      cancelNotices(paper);
      paper.history.unshift({ id: identity(), at: new Date().toISOString(), actorId, action: "Session annulée · " + detail });
    }
    session.status = status;
    session.revision++;
    write(data, actorId, session.label, sessionStatuses[status] + (detail ? " · " + detail : ""));
    return session;
  },

  savePaper(examId: string, input: PaperInput, actorId: string, current?: Pick<ExamPaper, "id" | "revision">) {
    const data = list();
    const { session, period } = examFor(data, examId);
    if (!["draft", "planned", "open", "running"].includes(session.status)) throw new Error("Cette session est en consultation.");
    const next = paperSettings(input, session, period);
    if (!current) {
      const paper: ExamPaper = { ...next, id: identity(), examId, status: "draft", version: 1, revision: 0,
        candidates: [], rooms: [], notices: [], rosterValidated: false, history: [] };
      data.papers.unshift(paper);
      return savePaper(data, paper, actorId, "Épreuve créée");
    }
    const { paper } = paperFor(data, current.id, current.revision, ["draft"]);
    if (paper.examId !== examId) throw new Error("Cette épreuve appartient à un autre examen.");
    if (paper.offerId !== next.offerId || paper.targetKey !== next.targetKey) {
      paper.candidates = [];
      paper.rosterValidated = false;
    }
    Object.assign(paper, next);
    return savePaper(data, paper, actorId, "Planification modifiée");
  },

  loadCandidates(id: string, revision: number, actorId: string) {
    const data = list();
    const { paper } = paperFor(data, id, revision, ["draft"]);
    const automatic = evaluationRoster(paper.targets);
    const exceptions = paper.candidates.filter(({ reason }) => reason);
    paper.candidates = [...automatic.filter(({ studentId }) => !exceptions.some((candidate) => candidate.studentId === studentId))
      .map((candidate) => ({ ...candidate, roomId: "", seat: null })), ...exceptions];
    invalidatePlacement(paper);
    paper.rosterValidated = false;
    return savePaper(data, paper, actorId, "Liste actualisée depuis les inscriptions · " + activeCandidates(paper).length + " candidats");
  },

  changeCandidate(id: string, revision: number, studentId: string, excluded: boolean, reason: string, actorId: string) {
    const data = list();
    const { paper } = paperFor(data, id, revision, ["draft"]);
    const text = required(reason, 240, "Renseignez le motif de l’ajout ou de l’exclusion.");
    const student = mockStudents.list().find((entry) => entry.id === studentId && entry.status !== "suspended"
      && entry.enrollments.some(({ year, status }) => year === paper.yearId && (status === "active" || status === "completed")));
    const candidate = paper.candidates.find((entry) => entry.studentId === studentId);
    if ((!excluded && !student) || (excluded && !candidate)) throw new Error("Ce candidat n’est plus disponible.");
    if (candidate) Object.assign(candidate, { excluded, reason: text, roomId: "", seat: null });
    else paper.candidates.push({ studentId, name: student!.name, roomId: "", seat: null, reason: text });
    paper.rosterValidated = false;
    return savePaper(data, paper, actorId, (excluded ? "Candidat exclu" : "Candidat ajouté") + " · " + studentId + " · " + text);
  },

  validateRoster(id: string, revision: number, actorId: string) {
    const data = list();
    const { paper } = paperFor(data, id, revision, ["draft"]);
    if (!activeCandidates(paper).length) throw new Error("Ajoutez au moins un candidat.");
    paper.rosterValidated = true;
    return savePaper(data, paper, actorId, "Liste des candidats validée");
  },

  saveRooms(id: string, revision: number, rooms: { roomId: string; seats: number; proctorIds: string[] }[], actorId: string) {
    const data = list();
    const { paper } = paperFor(data, id, revision, ["draft"]);
    const resources = mockSchedule.list().rooms;
    const teachers = mockTeachers.list().teachers;
    const ids = rooms.map(({ roomId }) => roomId);
    const proctorIds = rooms.flatMap((room) => room.proctorIds);
    if (new Set(ids).size !== ids.length || new Set(proctorIds).size !== proctorIds.length) {
      throw new Error("Une salle et un surveillant ne peuvent figurer qu’une fois sur cette épreuve.");
    }
    paper.rooms = rooms.map(({ roomId, seats, proctorIds: assigned }): ExamRoom => {
      const room = resources.find((entry) => entry.id === roomId && !entry.archived);
      if (!room || !Number.isInteger(seats) || seats < 1 || seats > room.seats) throw new Error("Vérifiez la salle et sa capacité réservée.");
      return { roomId, label: room.label, location: [room.campus, room.building].filter(Boolean).join(" · "), seats,
        proctors: assigned.map((proctorId) => {
          const teacher = teachers.find(({ id: idTeacher, status }) => idTeacher === proctorId && status === "active");
          if (!teacher) throw new Error("Choisissez un surveillant actif.");
          return { id: proctorId, name: teacherName(teacher) };
        }) };
    });
    invalidatePlacement(paper);
    return savePaper(data, paper, actorId, "Salles et surveillance enregistrées · " + paper.rooms.map(({ label }) => label).join(", "));
  },

  place(id: string, revision: number, actorId: string) {
    const data = list();
    const { paper } = paperFor(data, id, revision, ["draft"]);
    const roster = activeCandidates(paper).sort((a, b) => a.name.localeCompare(b.name, "fr") || a.studentId.localeCompare(b.studentId));
    if (!paper.rosterValidated || !roster.length) throw new Error("Validez d’abord la liste des candidats.");
    if (roster.length > paper.rooms.reduce((sum, { seats }) => sum + seats, 0)) throw new Error("Les salles ne disposent pas de suffisamment de places.");
    let index = 0;
    for (const room of paper.rooms) {
      for (let seat = 1; seat <= room.seats && index < roster.length; seat++, index++) {
        Object.assign(roster[index], { roomId: room.roomId, seat });
      }
    }
    return savePaper(data, paper, actorId, "Placement automatique · " + roster.length + " candidats");
  },

  transitionPaper(id: string, revision: number, next: ExamPaper["status"], actorId: string, reason = "") {
    const data = list();
    const { paper, session, period } = paperFor(data, id, revision, ["draft", "ready", "published"]);
    let action: string;
    if ((next === "ready" && paper.status === "draft") || (next === "published" && paper.status === "ready")) {
      paperSettings(paper, session, period);
      const { errors } = examIssues(paper, data);
      if (errors.length) throw new Error(errors[0]);
      if (next === "published" && !["open", "running"].includes(session.status)) throw new Error("Ouvrez la session avant de publier l’épreuve.");
      if (next === "published" && session.noticePolicy === "required" && activeCandidates(paper).some((candidate) =>
        !paper.notices.some((notice) => notice.studentId === candidate.studentId && notice.version === paper.version && notice.status === "published"))) {
        throw new Error("Publiez les convocations de cette version avant de publier l’épreuve.");
      }
      action = next === "ready" ? "Épreuve validée" : "Épreuve publiée";
    } else if ((next === "draft" && paper.status !== "draft") || next === "cancelled") {
      if (paper.collection || paper.incidents?.length || mockAttendance.list().sheets.some(({ examPaperId }) => examPaperId === id)) {
        throw new Error("Le déroulement de l’épreuve a commencé. Conservez le créneau et consignez les événements dans les incidents.");
      }
      const text = required(reason, 240, "Renseignez le motif du changement.");
      cancelNotices(paper);
      if (next === "draft") paper.version++;
      action = (next === "draft" ? "Planification rouverte · V" + paper.version : "Épreuve annulée") + " · " + text;
    } else throw new Error("Ce changement d’état est indisponible.");
    paper.status = next;
    return savePaper(data, paper, actorId, action);
  },

  generateNotices(id: string, revision: number, actorId: string) {
    const data = list();
    const { paper, exam, session } = paperFor(data, id, revision, ["ready", "published"]);
    if (session.noticePolicy === "disabled") throw new Error("Les convocations sont désactivées.");
    const roster = activeCandidates(paper);
    if (paper.notices.some(({ version, status }) => version === paper.version && status !== "cancelled")) throw new Error("Les convocations sont déjà générées.");
    const generatedAt = new Date().toISOString();
    paper.notices.unshift(...roster.map((candidate) => {
      const room = paper.rooms.find(({ roomId }) => roomId === candidate.roomId);
      if (!room || candidate.seat === null) throw new Error("Terminez le placement avant de générer les convocations.");
      return { id: identity(), version: paper.version, studentId: candidate.studentId, name: candidate.name, room: room.label,
        location: room.location, seat: candidate.seat, yearId: paper.yearId, program: paper.program, level: paper.level, exam: exam.label,
        subject: paper.subject, paper: paper.label, date: paper.date, start: paper.start, end: paper.end, instructions: paper.instructions,
        status: "generated" as const, generatedAt };
    }));
    return savePaper(data, paper, actorId, roster.length + " convocations générées");
  },

  publishNotices(id: string, revision: number, actorId: string) {
    const data = list();
    const { paper, session } = paperFor(data, id, revision, ["ready", "published"]);
    if (session.noticePolicy === "disabled" || !["open", "running"].includes(session.status)) throw new Error("Ouvrez la session pour publier les convocations.");
    const current = paper.notices.filter(({ version, status }) => version === paper.version && status === "generated");
    if (!current.length) throw new Error("Générez d’abord les convocations.");
    const { errors } = examIssues(paper, data);
    if (errors.length) throw new Error(errors[0]);
    const publishedAt = new Date().toISOString();
    for (const notice of current) Object.assign(notice, { status: "published", publishedAt });
    return savePaper(data, paper, actorId, current.length + " convocations publiées");
  },
};
