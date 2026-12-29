import { adminId, directorId } from "../accounts/fixtures";
import type { AuditEvent, NewAuditEvent } from "./models";

export const auditStorageKey = "inedit.admin.demo.audit.v1";
const demoEpoch = Date.now();

function seed(id: number, daysAgo: number, event: NewAuditEvent): AuditEvent {
  return { id: "JNL-" + id, at: new Date(demoEpoch - daysAgo * 86_400_000).toISOString(), ...event };
}

const initialEvents = [
  seed(1, .02, { actorId: directorId, subjectId: directorId, action: "LOGIN_SUCCESS", outcome: "success",
    target: "Espace de direction", ip: "192.0.2.31", device: "Edge · Windows" }),
  seed(2, .7, { actorId: adminId, action: "PERMISSION_CHANGED", outcome: "recorded",
    target: "Scolarité", detail: "Mise à jour des accès au suivi des inscriptions." }),
  seed(3, 1.1, { actorId: null, action: "LOGIN_FAILED", outcome: "blocked",
    target: "Portail d’administration", ip: "203.0.113.25", device: "Navigateur non identifié" }),
  seed(4, 2, { actorId: adminId, subjectId: "ADM-005", action: "ROLE_ASSIGNED", outcome: "recorded", target: "Étudiant" }),
  seed(5, 5, { actorId: adminId, subjectId: "ADM-004", action: "ACCOUNT_CREATED", outcome: "success", target: "Sophie Bernard" }),
  seed(6, 11, { actorId: "ADM-003", subjectId: "ADM-003", action: "LOGOUT", outcome: "success", target: "Session du poste de scolarité" }),
];

function list(): AuditEvent[] {
  const saved = localStorage.getItem(auditStorageKey);
  return saved ? JSON.parse(saved) as AuditEvent[] : [...initialEvents];
}

export const mockAudit = {
  list,

  record(event: NewAuditEvent) {
    const stored = list();
    const entry: AuditEvent = { ...event, id: "JNL-" + crypto.randomUUID(), at: new Date().toISOString() };
    localStorage.setItem(auditStorageKey, JSON.stringify([entry, ...stored]));
    // Chaque opération est journalisée : les compteurs de la page se mettent à jour après elle.
    window.dispatchEvent(new Event("inedit:change"));
  },

  reset() {
    localStorage.removeItem(auditStorageKey);
  },
};
