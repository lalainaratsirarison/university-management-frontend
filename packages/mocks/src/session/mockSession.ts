import { adminId, directorId, initialAccounts } from "../accounts/fixtures";
import { mockAccounts } from "../accounts/mockAccounts";
import { mockAudit } from "../audit/mockAudit";
import { mockSessions } from "./mockSessions";
import { isOpenSession, type AdminSessionIdentity } from "./sessionModels";

const sessionKey = "inedit.admin.demo.session.v1";
export const demoPassword = "Campus-demo-2025";

export const demoProfiles = [
  { id: adminId, label: "Administration" },
  { id: directorId, label: "Direction · lecture seule" },
].map((profile) => ({
  ...profile,
  email: initialAccounts.find((account) => account.id === profile.id)!.email,
}));

function start(accountId: string) {
  const session = mockSessions.start(accountId);
  const identity: AdminSessionIdentity = { id: session.id, accountId };
  sessionStorage.setItem(sessionKey, JSON.stringify(identity));
  return session;
}

function read(): AdminSessionIdentity | null {
  const saved = sessionStorage.getItem(sessionKey);
  if (!saved) return null;
  if (demoProfiles.some(({ id }) => id === saved)) {
    const session = start(saved);
    return { id: session.id, accountId: saved };
  }

  try {
    const identity = JSON.parse(saved) as AdminSessionIdentity | null;
    const session = identity && mockSessions.list().find((entry) => entry.id === identity.id && entry.accountId === identity.accountId);
    return session && isOpenSession(session) ? identity : null;
  } catch {
    return null;
  }
}

export const mockSession = {
  read,

  async signIn(email: string, password: string) {
    const account = mockAccounts.list().find((item) => item.email === email.trim().toLowerCase());
    if (!account || !demoProfiles.some((profile) => profile.id === account.id) || password !== demoPassword || account.status !== "ACTIF") {
      mockAudit.record({ actorId: null, subjectId: account?.id, action: "LOGIN_FAILED", outcome: "blocked",
        target: "Portail d’administration" });
      throw new Error(account && account.status !== "ACTIF" ? "Ce compte de démonstration est inactif." : "Identifiants de démonstration incorrects.");
    }
    mockAccounts.recordLogin(account.id);
    const session = start(account.id);
    mockAudit.record({ actorId: account.id, subjectId: account.id, action: "LOGIN_SUCCESS", outcome: "success",
      target: "Portail d’administration", ip: session.ip, device: session.browser });
    return { id: session.id, accountId: account.id };
  },

  signOut(session: AdminSessionIdentity | null) {
    if (session) mockSessions.close(session.id);
    sessionStorage.removeItem(sessionKey);
  },
};
