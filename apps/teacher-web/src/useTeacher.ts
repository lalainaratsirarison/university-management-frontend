import { teacherForAccount } from "@university/mocks/session/portalSessions";
import type { Teacher } from "@university/mocks/teachers/teacherModels";
import { usePortalSession } from "../../shared/session/PortalSession";

/** Fiche de la personne connectée. À n’utiliser que dans les pages protégées. */
export function useTeacher(): Teacher {
  const { accountId } = usePortalSession();
  const teacher = accountId ? teacherForAccount(accountId) : undefined;
  if (!teacher) throw new Error("Aucune fiche n’est liée à cette session.");
  return teacher;
}
