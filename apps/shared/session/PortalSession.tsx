import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import type { DemoSession } from "@university/mocks/session/demoSession";

interface PortalSession {
  accountId: string | null;
  signIn(email: string, password: string): Promise<void>;
  signOut(): void;
}

const PortalSessionContext = createContext<PortalSession | null>(null);

export function PortalSessionProvider({ demo, children }: { demo: DemoSession; children: ReactNode }) {
  const queryClient = useQueryClient();
  const [, refresh] = useReducer((count: number) => count + 1, 0);

  // Les autres portails écrivent dans le même stockage : tout changement peut concerner la page ouverte.
  useEffect(() => {
    function sync() {
      refresh();
      void queryClient.invalidateQueries();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [queryClient]);

  const session = demo.read();
  const active = session && mockAccounts.list().some(({ id, status }) => id === session.accountId && status === "ACTIF");

  return <PortalSessionContext.Provider value={{
    accountId: active ? session.accountId : null,
    async signIn(email, password) {
      await demo.signIn(email, password);
      refresh();
    },
    signOut() {
      demo.signOut(session);
      refresh();
    },
  }}>{children}</PortalSessionContext.Provider>;
}

export function usePortalSession() {
  const context = useContext(PortalSessionContext);
  if (!context) throw new Error("PortalSessionProvider est requis.");
  return context;
}

export function RequirePortalSession() {
  const { accountId } = usePortalSession();
  const { pathname, search } = useLocation();
  return accountId ? <Outlet /> : <Navigate to="/connexion" replace state={{ from: pathname + search }} />;
}
