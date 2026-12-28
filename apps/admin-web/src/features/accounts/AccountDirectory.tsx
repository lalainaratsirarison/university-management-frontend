import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ShieldAlert, ShieldCheck, UserCog, Users } from "lucide-react";
import { Alert, Avatar, Button, Card, DataTable, EmptyState, Metric, PageHeader, SearchInput, Select, Skeleton, type Column } from "@university/ui";
import { RoleBadges, StatusBadge } from "./AccountBadges";
import { accountName, accountStatuses, type Account } from "@university/mocks/accounts/models";
import { useAccounts } from "@university/mocks/accounts/useAccounts";
import { useRoles } from "@university/mocks/roles/useRoles";

const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });

const columns: Column<Account>[] = [
  { id: "name", label: "Utilisateur", compare: (a, b) => accountName(a).localeCompare(accountName(b), "fr"),
    render: (account) => <div className="admin-account-person">
      <Avatar name={accountName(account)} />
      <div><Link to={"/utilisateurs/" + account.id}>{accountName(account)}</Link><small className="ui-muted">{account.email}</small></div>
    </div> },
  { id: "role", label: "Rôles", render: (account) => <RoleBadges assigned={account.roles} /> },
  { id: "department", label: "Département ou faculté", render: (account) => account.department },
  { id: "last-login", label: "Dernière connexion", render: (account) => account.lastLogin ? dateTime.format(new Date(account.lastLogin)) : "Jamais" },
  { id: "2fa", label: "Sécurité 2FA", render: (account) => account.twoFactor ? "Activée" : "Désactivée" },
  { id: "status", label: "Statut", render: (account) => <StatusBadge status={account.status} /> },
];

const normalize = (value: string) => value.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("fr");

export function AccountDirectory({ canManage }: { canManage: boolean }) {
  const accountsQuery = useAccounts();
  const { data: roles = [] } = useRoles();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [twoFactor, setTwoFactor] = useState("");

  const accounts = accountsQuery.data ?? [];
  const active = accounts.filter((account) => account.status === "ACTIF").length;
  const staff = accounts.filter((account) => account.roles.includes("ADMINISTRATEUR") || account.roles.includes("SCOLARITE")).length;
  const results = accounts.filter((account) => {
    const searchable = normalize([accountName(account), account.email, account.id].join(" "));
    return searchable.includes(normalize(query)) &&
      (!role || account.roles.some((assigned) => assigned === role)) &&
      (!status || account.status === status) &&
      (!twoFactor || String(account.twoFactor) === twoFactor);
  });

  return <div className="ui-dashboard">
    <PageHeader title="Gestion des comptes utilisateurs" description="Administration des accès et des rôles"
      action={canManage && <Link className="ui-button ui-button--secondary" to="/utilisateurs/nouveau">
        <Plus size={18} aria-hidden="true" /> Nouvel utilisateur
      </Link>} />
    {accountsQuery.isPending ? <Card className="ui-panel"><Skeleton label="Chargement des utilisateurs" /></Card> :
      accountsQuery.isError ? <Alert tone="danger">Les comptes de démonstration n’ont pas pu être chargés.
        <Button variant="ghost" onClick={() => { void accountsQuery.refetch(); }}>Réessayer</Button>
      </Alert> : <>
        <section className="ui-metrics admin-account-metrics" aria-label="Indicateurs des comptes">
          <Metric label="Total des comptes" value={String(accounts.length)} icon={Users} />
          <Metric label="Comptes actifs" value={String(active)} icon={ShieldCheck} />
          <Metric label="Administration et scolarité" value={String(staff)} tone="warning" icon={UserCog} />
          <Metric label="Suspendus ou en attente" value={String(accounts.length - active)} tone="coral" icon={ShieldAlert} />
        </section>
        <Card className="admin-account-filters">
          <SearchInput label="Rechercher un compte" placeholder="Nom, e-mail ou identifiant…" value={query}
            onChange={(event) => setQuery(event.target.value)} />
          <Select aria-label="Filtrer par rôle" value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">Tous les rôles</option>
            {roles.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
          </Select>
          <Select aria-label="Filtrer par statut" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Tous les statuts</option>
            {Object.entries(accountStatuses).map(([value, entry]) => <option key={value} value={value}>{entry.label}</option>)}
          </Select>
          <Select aria-label="Filtrer par état 2FA" value={twoFactor} onChange={(event) => setTwoFactor(event.target.value)}>
            <option value="">Authentification 2FA</option><option value="true">Activée</option><option value="false">Désactivée</option>
          </Select>
        </Card>
        <Card className="admin-account-table">
          {results.length === 0 ? <EmptyState title="Aucun compte trouvé" description="Modifiez ou réinitialisez les filtres."
            action={<Button variant="outline" onClick={() => { setQuery(""); setRole(""); setStatus(""); setTwoFactor(""); }}>
              Réinitialiser les filtres
            </Button>} /> : <>
            <DataTable key={JSON.stringify([query, role, status, twoFactor])} caption="Comptes utilisateurs"
              rows={results} columns={columns} rowKey={(account) => account.id} pageSize={5} />
            <p className="admin-result-count ui-muted" aria-live="polite">{results.length} compte{results.length > 1 ? "s" : ""}</p>
          </>}
        </Card>
      </>}
  </div>;
}
