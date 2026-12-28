import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRefreshAccounts } from "@university/mocks/accounts/useAccounts";
import { useRefreshAudit } from "@university/mocks/audit/useAudit";
import { auditStorageKey } from "@university/mocks/audit/mockAudit";
import { mockSession } from "@university/mocks/session/mockSession";
import { sessionsStorageKey } from "@university/mocks/session/mockSessions";
import type { AdminSessionIdentity } from "@university/mocks/session/sessionModels";
import { useRefreshSessions } from "@university/mocks/session/useSessions";

interface AdminSession {
  session: AdminSessionIdentity | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const AdminSessionContext = createContext<AdminSession | null>(null);

export function AdminSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(mockSession.read);
  const refreshAccounts = useRefreshAccounts();
  const refreshAudit = useRefreshAudit();
  const refreshSessions = useRefreshSessions();

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === sessionsStorageKey || event.key === null) {
        const current = mockSession.read();
        setSession((previous) => previous?.id === current?.id ? previous : current);
        void refreshSessions();
      }
      if (event.key === auditStorageKey || event.key === null) void refreshAudit();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refreshAudit, refreshSessions]);

  async function signIn(email: string, password: string) {
    try {
      const identity = await mockSession.signIn(email, password);
      void refreshAccounts();
      void refreshSessions();
      setSession(identity);
    } finally {
      void refreshAudit();
    }
  }

  function signOut() {
    mockSession.signOut(session);
    setSession(null);
    void refreshSessions();
    void refreshAudit();
  }

  return <AdminSessionContext.Provider value={{ session, signIn, signOut }}>
    {children}
  </AdminSessionContext.Provider>;
}

export function useAdminSession() {
  const context = useContext(AdminSessionContext);
  if (!context) throw new Error("AdminSessionProvider est requis.");
  return context;
}
