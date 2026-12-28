import { Breadcrumb } from "@university/ui";
import { accountName } from "@university/mocks/accounts/models";
import { AccountRecord } from "../../features/accounts/AccountRecord";
import { AuditDirectory } from "../../features/audit/AuditDirectory";

export function AccountActivityPage() {
  return <AccountRecord>{(account) => <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Utilisateurs", to: "/utilisateurs" },
      { label: accountName(account), to: "/utilisateurs/" + account.id }, { label: "Journal d’activité" }]} />
    <AuditDirectory title={"Journal d’activité de " + accountName(account)} accountId={account.id}
      description="Connexions et actions effectuées par ce compte ou le concernant." />
  </div>}</AccountRecord>;
}
