import { studentForAccount } from "@university/mocks/session/portalSessions";
import type { Student } from "@university/mocks/students/models";
import { usePortalSession } from "../../shared/session/PortalSession";

/** Fiche de la personne connectée. À n’utiliser que dans les pages protégées. */
export function useStudent(): Student {
  const { accountId } = usePortalSession();
  const student = accountId ? studentForAccount(accountId) : undefined;
  if (!student) throw new Error("Aucune fiche n’est liée à cette session.");
  return student;
}
