import { Breadcrumb } from "@university/ui";
import { accountName } from "@university/mocks/accounts/models";
import { AccountRecord } from "../../features/accounts/AccountRecord";
import { SessionDirectory } from "../../features/session/SessionDirectory";
import { useAdmin } from "../../layouts/AdminLayout";

export function AccountSessionsPage() {
  const { canRevokeSessions } = useAdmin();
  return <AccountRecord>{(account) => <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Utilisateurs", to: "/utilisateurs" },
      { label: accountName(account), to: "/utilisateurs/" + account.id }, { label: "Sessions" }]} />
    <SessionDirectory title={"Sessions de " + accountName(account)} accountId={account.id} canRevoke={canRevokeSessions}
      description="Connexions et appareils associés à ce compte." />
  </div>}</AccountRecord>;
}
