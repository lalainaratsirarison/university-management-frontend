import { adminId, directorId, initialAccounts } from "../accounts/fixtures";
import { createDemoSession, type DemoSession } from "./demoSession";
import { mockSessions } from "./mockSessions";

export { demoPassword } from "./demoSession";

const sessionKey = "inedit.admin.demo.session.v1";

export const demoProfiles = [
  { id: adminId, label: "Administration" },
  { id: directorId, label: "Direction · lecture seule" },
].map((profile) => ({
  ...profile,
  email: initialAccounts.find((account) => account.id === profile.id)!.email,
}));

const demo = createDemoSession({
  storageKey: sessionKey, accountIds: demoProfiles.map(({ id }) => id), target: "Portail d’administration",
});

export const mockSession: DemoSession = {
  ...demo,

  read() {
    const saved = sessionStorage.getItem(sessionKey);
    // Les anciennes sessions n’enregistraient que l’identifiant du compte.
    if (saved && demoProfiles.some(({ id }) => id === saved)) {
      const { id } = mockSessions.start(saved);
      sessionStorage.setItem(sessionKey, JSON.stringify({ id, accountId: saved }));
    }
    return demo.read();
  },
};
