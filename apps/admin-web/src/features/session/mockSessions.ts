import { adminId, directorId } from "../accounts/fixtures";
import { mockAudit } from "../audit/mockAudit";
import { isOpenSession, type UserSession } from "./sessionModels";

export const sessionsStorageKey = "inedit.admin.demo.sessions.v1";
const minute = 60_000;
const duration = 7 * 24 * 60 * minute;

function seedSessions(now: number): UserSession[] {
  const examples = [
    { id: "SES-01", accountId: adminId, device: "Mobile", browser: "Safari · iOS", ip: "192.0.2.12",
      location: "Antananarivo", age: 5, flagged: false },
    { id: "SES-02", accountId: adminId, device: "Ordinateur", browser: "Firefox · Linux", ip: "192.0.2.21",
      location: "Antsirabe", age: 46, flagged: false },
    { id: "SES-03", accountId: directorId, device: "Ordinateur", browser: "Edge · Windows", ip: "192.0.2.31",
      location: "Antananarivo", age: 9, flagged: false },
    { id: "SES-04", accountId: "ADM-003", device: "Ordinateur", browser: "Chrome · Windows", ip: "198.51.100.33",
      location: "Campus principal", age: 18, flagged: false },
    { id: "SES-05", accountId: "ADM-004", device: "Ordinateur", browser: "Firefox · Linux", ip: "203.0.113.25",
      location: "Localisation inhabituelle", age: 12, flagged: true },
    { id: "SES-06", accountId: "ADM-005", device: "Mobile", browser: "Chrome · Android", ip: "198.51.100.42",
      location: "Fianarantsoa", age: 3, flagged: false },
  ] as const;
  return examples.map(({ age, ...entry }) => ({
    ...entry, startedAt: new Date(now - (age + 32) * minute).toISOString(),
    lastActivityAt: new Date(now - age * minute).toISOString(),
    expiresAt: new Date(now + duration).toISOString(),
  }));
}

function save(sessions: readonly UserSession[]) {
  localStorage.setItem(sessionsStorageKey, JSON.stringify(sessions));
}

function list(): UserSession[] {
  const saved = localStorage.getItem(sessionsStorageKey);
  if (saved) return JSON.parse(saved) as UserSession[];
  const sessions = seedSessions(Date.now());
  save(sessions);
  return sessions;
}

export const mockSessions = {
  list,

  start(accountId: string) {
    const sessions = list();
    const now = Date.now();
    const session: UserSession = {
      id: "SES-" + crypto.randomUUID(), accountId, browser: "Navigateur actuel", device: "Ordinateur",
      ip: "192.0.2.10", location: "Session de démonstration",
      startedAt: new Date(now).toISOString(), lastActivityAt: new Date(now).toISOString(),
      expiresAt: new Date(now + duration).toISOString(), flagged: false,
    };
    save([session, ...sessions]);
    return session;
  },

  close(id: string) {
    const sessions = list();
    const found = sessions.find((session) => session.id === id && isOpenSession(session));
    if (!found) return;
    const at = new Date().toISOString();
    save(sessions.map((session) => session.id === id ? { ...session, ended: { at, reason: "logout" } } : session));
    mockAudit.record({ actorId: found.accountId, subjectId: found.accountId, action: "LOGOUT", outcome: "success",
      target: id, ip: found.ip, device: found.browser });
  },

  async revoke(ids: readonly string[], actor: { id: string; accountId: string }, accountScope?: string) {
    const idsToRevoke = new Set(ids);
    const sessions = list();
    const at = new Date().toISOString();
    const revoked = sessions.filter((session) => idsToRevoke.has(session.id) && session.id !== actor.id
      && (!accountScope || session.accountId === accountScope) && isOpenSession(session));
    const revokedIds = new Set(revoked.map(({ id }) => id));
    if (!revoked.length) return 0;
    save(sessions.map((session) => revokedIds.has(session.id)
      ? { ...session, ended: { at, reason: "revoked" } }
      : session));
    for (const session of revoked) {
      mockAudit.record({ actorId: actor.accountId, subjectId: session.accountId, action: "SESSION_REVOKED", outcome: "recorded",
        target: session.browser, detail: "Session " + session.id, ip: session.ip, device: session.browser });
    }
    return revoked.length;
  },

  reset(currentId: string) {
    const current = list().find((session) => session.id === currentId && isOpenSession(session));
    const fixtures = seedSessions(Date.now());
    save(current ? [current, ...fixtures] : fixtures);
  },
};
