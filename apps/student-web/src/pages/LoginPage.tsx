import { studentAccountId } from "@university/mocks/accounts/fixtures";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import { PortalLogin } from "../../../shared/session/PortalLogin";

export function LoginPage() {
  const email = mockAccounts.list().find(({ id }) => id === studentAccountId)?.email ?? "";
  return <PortalLogin space="Espace étudiant" email={email} demoLabel="Mialy Rajaona · Étudiante" />;
}
