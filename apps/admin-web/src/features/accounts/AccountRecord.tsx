import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Avatar, Breadcrumb, Card, EmptyState, PageHeader, Skeleton } from "@university/ui";
import { RoleBadges, StatusBadge } from "./AccountBadges";
import { accountName, type Account } from "@university/mocks/accounts/models";
import { useAccounts } from "@university/mocks/accounts/useAccounts";

export function AccountRecord({ children }: { children: (account: Account) => ReactNode }) {
  const { id } = useParams();
  const query = useAccounts();
  if (query.isPending) return <Card className="ui-panel"><Skeleton label="Chargement du compte" /></Card>;
  if (query.isError) return <Alert tone="danger">Impossible de charger le compte.</Alert>;
  const account = query.data.find((entry) => entry.id === id);
  if (!account) return <Card><EmptyState title="Compte introuvable" action={<Link to="/utilisateurs">Retour aux utilisateurs</Link>} /></Card>;
  return children(account);
}

export function AccountHeading({ account, editing = false, actions }: { account: Account; editing?: boolean; actions?: ReactNode }) {
  const name = accountName(account);
  const items = [{ label: "Administration", to: "/" }, { label: "Comptes utilisateurs", to: "/utilisateurs" },
    { label: name, to: "/utilisateurs/" + account.id }];

  return <>
    <Breadcrumb items={editing ? [...items, { label: "Modifier" }] : items} />
    <Card className="admin-account-heading">
      <Avatar name={name} />
      <PageHeader title={editing ? "Modifier le compte de " + name : name} description={account.email}
        context={<><RoleBadges assigned={account.roles} /><StatusBadge status={account.status} /></>} />
      {actions && <div className="ui-inline">{actions}</div>}
    </Card>
  </>;
}
