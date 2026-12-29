import { mockAccounts } from "../accounts/mockAccounts";
import type { PublishedOccurrence } from "../attendance/attendanceModels";
import { mockAttendance, occurrenceRoster, publishedOccurrences } from "../attendance/mockAttendance";
import type { Evaluation } from "../evaluations/evaluationModels";
import { mockEvaluations } from "../evaluations/mockEvaluations";
import { mockRoles } from "../roles/mockRoles";
import { permissionsFor } from "../roles/models";
import { mockOffers } from "../teaching/mockOffers";
import { today } from "./portalWeek";

const reserved = "Cette action est réservée à l’administration.";

/** Séances de l’enseignant. Un appel dont la séance a quitté le planning reste listé comme annulé. */
export function teacherSessions(teacherId: string): PublishedOccurrence[] {
  const published = publishedOccurrences();
  const ids = new Set(published.map(({ occurrence }) => occurrence.id));
  const removed = mockAttendance.list().sheets
    .filter(({ occurrence, examPaperId }) => !examPaperId && !ids.has(occurrence.id))
    .map(({ occurrence, yearId, version }) => ({ yearId, version, occurrence: { ...occurrence, status: "cancelled" as const } }));
  return [...published, ...removed].filter(({ occurrence }) => occurrence.teacherId === teacherId)
    .sort((a, b) => (a.occurrence.date + a.occurrence.start).localeCompare(b.occurrence.date + b.occurrence.start));
}

export function teacherEvaluations(teacherId: string): Evaluation[] {
  const offers = new Set(mockOffers.list().filter(({ team }) => team.some((member) => member.teacherId === teacherId)).map(({ id }) => id));
  return mockEvaluations.list().filter(({ offerId }) => offers.has(offerId));
}

/** Publics distincts des séances maintenues, avec leur effectif réel. */
export function teacherClasses(teacherId: string) {
  const classes = new Map<string, { id: string; label: string; subject: string; students: number }>();
  for (const session of teacherSessions(teacherId)) {
    const { targets, subject, status } = session.occurrence;
    const label = targets.map((target) => target.label).join(", ");
    const id = label + "|" + subject;
    if (status !== "cancelled" && !classes.has(id)) classes.set(id, { id, label, subject, students: occurrenceRoster(session).length });
  }
  return [...classes.values()];
}

function accountRoles(accountId: string) {
  return mockAccounts.list().find(({ id }) => id === accountId)?.roles ?? [];
}

export function teacherRights(accountId: string) {
  const permissions = permissionsFor(accountRoles(accountId), mockRoles.list());
  return { attendance: permissions.has("attendance.record"), grades: permissions.has("grade.update") };
}

/** Opérations d’appel limitées aux séances de l’enseignant et aux droits de son rôle. */
export function teacherAttendance(teacherId: string, accountId: string): Pick<typeof mockAttendance, "open" | "saveMarks" | "transition" | "correct"> {
  const actor = { id: accountId, roles: [...accountRoles(accountId)] };
  function authorize(id: string) {
    const session = teacherSessions(teacherId).find(({ occurrence }) => occurrence.id === id);
    if (!session) throw new Error("Cette séance est introuvable.");
    if (!teacherRights(accountId).attendance) throw new Error("Votre rôle ne permet pas de faire l’appel.");
    return session.occurrence;
  }
  return {
    open(id) {
      if (authorize(id).date > today()) throw new Error("L’appel s’ouvre le jour de la séance.");
      return mockAttendance.open(id, actor);
    },
    saveMarks(id, marks, _actor, revision) {
      authorize(id);
      return mockAttendance.saveMarks(id, marks, actor, revision);
    },
    transition(id, action, _actor, _reason, revision) {
      authorize(id);
      if (action !== "close") throw new Error(reserved);
      return mockAttendance.transition(id, action, actor, "", revision);
    },
    correct() { throw new Error(reserved); },
  };
}

/** Opérations de notation limitées aux évaluations de l’enseignant et aux droits de son rôle. */
export function teacherGrades(teacherId: string, accountId: string): Pick<typeof mockEvaluations, "transition" | "saveGrades" | "correct"> {
  function authorize(id: string) {
    const item = teacherEvaluations(teacherId).find((entry) => entry.id === id);
    if (!item) throw new Error("Cette évaluation est introuvable.");
    if (!teacherRights(accountId).grades) throw new Error("Votre rôle ne permet pas de saisir les notes.");
    return item;
  }
  return {
    transition(id, revision, next) {
      const { status } = authorize(id);
      const allowed = (status === "draft" && next === "entry") || (status === "entry" && next === "review");
      if (!allowed) throw new Error(reserved);
      return mockEvaluations.transition(id, revision, next, accountId);
    },
    saveGrades(id, revision, rows, _actorId, imported) {
      authorize(id);
      return mockEvaluations.saveGrades(id, revision, rows, accountId, imported);
    },
    correct() { throw new Error(reserved); },
  };
}
