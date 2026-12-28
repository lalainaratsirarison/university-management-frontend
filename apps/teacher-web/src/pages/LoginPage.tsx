import { teacherAccountId } from "@university/mocks/accounts/fixtures";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import { PortalLogin } from "../../../shared/session/PortalLogin";

export function LoginPage() {
  const email = mockAccounts.list().find(({ id }) => id === teacherAccountId)?.email ?? "";
  return <PortalLogin space="Espace enseignant" email={email} demoLabel="Marc Laurent · Enseignant" />;
}
