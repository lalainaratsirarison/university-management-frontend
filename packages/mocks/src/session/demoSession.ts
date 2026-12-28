import { mockAccounts } from "../accounts/mockAccounts";
import { mockAudit } from "../audit/mockAudit";
import { mockSessions } from "./mockSessions";
import { isOpenSession, type AdminSessionIdentity } from "./sessionModels";

export const demoPassword = "Campus-demo-2025";

export interface DemoSession {
  read(): AdminSessionIdentity | null;
  signIn(email: string, password: string): Promise<AdminSessionIdentity>;
  signOut(session: AdminSessionIdentity | null): void;
}

export function createDemoSession({ storageKey, accountIds, target }: {
  storageKey: string; accountIds: readonly string[]; target: string;
}): DemoSession {
  return {
    read() {
      const saved = sessionStorage.getItem(storageKey);
      if (!saved) return null;
      try {
        const identity = JSON.parse(saved) as AdminSessionIdentity | null;
        const session = identity && mockSessions.list().find((entry) => entry.id === identity.id && entry.accountId === identity.accountId);
        return session && isOpenSession(session) ? identity : null;
      } catch {
        return null;
      }
    },

    async signIn(email, password) {
      const account = mockAccounts.list().find((item) => item.email === email.trim().toLowerCase());
      if (!account || !accountIds.includes(account.id) || password !== demoPassword || account.status !== "ACTIF") {
        mockAudit.record({ actorId: null, subjectId: account?.id, action: "LOGIN_FAILED", outcome: "blocked", target });
        throw new Error(account && account.status !== "ACTIF" ? "Ce compte de démonstration est inactif." : "Identifiants de démonstration incorrects.");
      }
      mockAccounts.recordLogin(account.id);
      const session = mockSessions.start(account.id);
      const identity: AdminSessionIdentity = { id: session.id, accountId: account.id };
      sessionStorage.setItem(storageKey, JSON.stringify(identity));
      mockAudit.record({ actorId: account.id, subjectId: account.id, action: "LOGIN_SUCCESS", outcome: "success",
        target, ip: session.ip, device: session.browser });
      return identity;
    },

    signOut(session) {
      if (session) mockSessions.close(session.id);
      sessionStorage.removeItem(storageKey);
    },
  };
}
