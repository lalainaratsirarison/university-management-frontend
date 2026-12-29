import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Alert, Button, Card, DataTable, EmptyState, FilterBar, ListLayout, ListPreview, ListViews, PageHeader, SearchInput, Select, Skeleton, type Column } from "@university/ui";
import { RoleBadges, StatusBadge } from "./AccountBadges";
import { accountName, accountStatuses, type Account } from "@university/mocks/accounts/models";
import { useAccounts } from "@university/mocks/accounts/useAccounts";
import { useRoles } from "@university/mocks/roles/useRoles";

const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });

const columns: Column<Account>[] = [
  { id: "name", label: "Utilisateur", compare: (a, b) => accountName(a).localeCompare(accountName(b), "fr"),
    render: (account) => <Link to={"/utilisateurs/" + account.id}>{accountName(account)}</Link> },
  { id: "role", label: "Rôles", render: (account) => <RoleBadges assigned={account.roles} /> },
  { id: "department", label: "Département ou faculté", render: (account) => account.department },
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
  const filtered = accounts.filter((account) => {
    const searchable = normalize([accountName(account), account.email, account.id].join(" "));
    return searchable.includes(normalize(query)) &&
      (!role || account.roles.some((assigned) => assigned === role)) &&
      (!twoFactor || String(account.twoFactor) === twoFactor);
  });
  const results = filtered.filter((account) => !status || account.status === status);
  const [selected, setSelected] = useState<string>();
  const shown = results.find(({ id }) => id === selected) ?? results[0];
  const reset = () => { setQuery(""); setRole(""); setStatus(""); setTwoFactor(""); };

  return <div className="ui-list-page">
    <PageHeader title="Gestion des comptes utilisateurs"
      action={canManage && <Link className="ui-button ui-button--primary" to="/utilisateurs/nouveau">
        <Plus size={18} aria-hidden="true" /> Nouvel utilisateur
      </Link>} />
    {accountsQuery.isPending ? <Card className="ui-panel"><Skeleton label="Chargement des utilisateurs" /></Card> :
      accountsQuery.isError ? <Alert tone="danger">Les comptes de démonstration n’ont pas pu être chargés.
        <Button variant="ghost" onClick={() => { void accountsQuery.refetch(); }}>Réessayer</Button>
      </Alert> : <>
        <ListViews label="Statut du compte" value={status} onChange={setStatus} views={[{ id: "", label: "Tous", count: filtered.length },
          ...Object.entries(accountStatuses).map(([id, { label }]) => ({ id, label, count: filtered.filter((account) => account.status === id).length }))]} />
        <FilterBar result={results.length + " compte" + (results.length > 1 ? "s" : "")} onReset={query || role || status || twoFactor ? reset : undefined} search={
          <SearchInput label="Rechercher un compte" placeholder="Nom, e-mail ou identifiant…" value={query}
            onChange={(event) => setQuery(event.target.value)} />}>
          <Select aria-label="Filtrer par rôle" value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">Tous les rôles</option>
            {roles.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
          </Select>
          <Select aria-label="Filtrer par état 2FA" value={twoFactor} onChange={(event) => setTwoFactor(event.target.value)}>
            <option value="">Authentification 2FA</option><option value="true">Activée</option><option value="false">Désactivée</option>
          </Select>
        </FilterBar>
        <ListLayout preview={shown && <ListPreview label="Aperçu du compte" name={accountName(shown)} detail={shown.id} facts={[
          ["E-mail", shown.email], ["Téléphone", shown.phone || "Non renseigné"], ["Rattachement", shown.department],
          ["Statut", <StatusBadge status={shown.status} />], ["2FA", shown.twoFactor ? "Activée" : "Désactivée"],
          ["Dernière connexion", shown.lastLogin ? dateTime.format(new Date(shown.lastLogin)) : "Jamais"],
        ]} action={<Link to={"/utilisateurs/" + shown.id} className="ui-button ui-button--outline">Ouvrir le compte</Link>} />}>
          {results.length ? <DataTable key={JSON.stringify([query, role, status, twoFactor])} caption="Comptes utilisateurs"
            rows={results} columns={columns} rowKey={(account) => account.id} selected={shown.id} onSelect={({ id }) => setSelected(id)} />
            : <EmptyState title="Aucun compte trouvé" description="Modifiez ou effacez les filtres." />}
        </ListLayout>
      </>}
  </div>;
}
