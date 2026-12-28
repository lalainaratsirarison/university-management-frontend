export interface UserSession {
  id: string;
  accountId: string;
  device: "Ordinateur" | "Mobile";
  browser: string;
  ip: string;
  location: string;
  startedAt: string;
  lastActivityAt: string;
  expiresAt: string;
  flagged: boolean;
  ended?: { at: string; reason: "logout" | "revoked" };
}

export type SessionStatus = "active" | "idle" | "flagged" | "expired" | "revoked" | "closed";

export const sessionLabels: Record<SessionStatus, string> = {
  active: "Active",
  idle: "Inactive",
  flagged: "Suspecte",
  expired: "Expirée",
  revoked: "Révoquée",
  closed: "Terminée",
};

export interface AdminSessionIdentity {
  id: string;
  accountId: string;
}

export function sessionStatus(session: UserSession, now = Date.now()): SessionStatus {
  if (session.ended) return session.ended.reason === "revoked" ? "revoked" : "closed";
  if (new Date(session.expiresAt).getTime() <= now) return "expired";
  if (session.flagged) return "flagged";
  if (now - new Date(session.lastActivityAt).getTime() > 30 * 60_000) return "idle";
  return "active";
}

export function isOpenSession(session: UserSession, now = Date.now()) {
  return !session.ended && new Date(session.expiresAt).getTime() > now;
}
