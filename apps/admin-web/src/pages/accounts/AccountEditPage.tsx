import { useAdmin } from "../../layouts/AdminLayout";
import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { Card, Panel } from "@university/ui";
import { AccountForm } from "../../features/accounts/AccountForm";
import { AccountHeading, AccountRecord } from "../../features/accounts/AccountRecord";
import { RoleBadges, StatusBadge } from "../../features/accounts/AccountBadges";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import type { Account, AccountDetails } from "@university/mocks/accounts/models";
import { useRefreshAccounts } from "@university/mocks/accounts/useAccounts";

function AccountEdit({ account, actorId }: { account: Account; actorId: string }) {
  const navigate = useNavigate();
  const refreshAccounts = useRefreshAccounts();
  const accountPath = "/utilisateurs/" + account.id;
  const mutation = useMutation({
    mutationFn: (details: AccountDetails) => mockAccounts.update(account.id, details, actorId),
    onSuccess: async () => {
      await refreshAccounts();
      navigate(accountPath, { replace: true, state: { notice: "Modifications enregistrées." } });
    },
  });
  return <div className="ui-dashboard">
    <AccountHeading account={account} editing />
    <div className="admin-account-edit-grid">
      <div className="ui-stack">
        <Card tone="ink" className="ui-feature">
          <StatusBadge status={account.status} />
          <h2>Profil du compte</h2>
          <p>{account.id} · {account.department}</p>
        </Card>
        <Panel title="Rôles attribués" action={<Link to={accountPath}>Voir les accès</Link>}>
          <RoleBadges assigned={account.roles} />
        </Panel>
      </div>
      <Panel title="Modifier les informations">
        <AccountForm key={account.id} defaults={account} pending={mutation.isPending} error={mutation.error?.message}
          lockStatus={account.id === actorId} cancelTo={accountPath} submitLabel="Enregistrer les modifications"
          onSubmit={(details) => mutation.mutate(details)} />
      </Panel>
    </div>
  </div>;
}

export function AccountEditPage() {
  const { profile } = useAdmin();
  return <AccountRecord>{(account) => <AccountEdit key={account.id} account={account} actorId={profile.id} />}</AccountRecord>;
}
