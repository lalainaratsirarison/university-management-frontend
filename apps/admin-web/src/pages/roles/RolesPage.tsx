import { useState } from "react";
import { Grid2X2, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, countViews, DataTable, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, type Column } from "@university/ui";
import { RoleBadge } from "../../features/roles/RoleBadge";
import { normalizeSearch, type PortalRole } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function RolesPage() {
  const { accounts, roles, canManageRoles } = useAdmin();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const filtered = roles.filter((role) => normalizeSearch([role.label, role.code, role.description].join(" ")).includes(normalizeSearch(search)));
  const results = filtered.filter((role) => !status || String(role.active) === status);
  const columns: Column<PortalRole>[] = [
    { id: "name", label: "Rôle", compare: (a, b) => a.label.localeCompare(b.label, "fr"), render: (role) => (
      <div className="admin-role-identity">
        <Link to={"/roles/" + role.code}>{role.label}</Link><code>{role.code}</code>
      </div>
    ) },
    { id: "description", label: "Description", render: (role) => role.description || "—" },
    { id: "kind", label: "Type", render: (role) => <Badge>{role.system ? "Système" : "Personnalisé"}</Badge> },
    { id: "accounts", label: "Comptes", render: (role) => accounts.filter((account) => account.roles.includes(role.code)).length },
    { id: "rights", label: "Permissions", render: (role) => role.permissions.length },
    { id: "status", label: "Statut", render: (role) => <RoleBadge role={role} statusOnly /> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Rôles et permissions"
      action={<div className="ui-inline">
        <Link className="ui-button ui-button--outline" to="/roles/matrice">
          <Grid2X2 size={18} aria-hidden="true" /> Matrice des permissions
        </Link>
        {canManageRoles && <Link className="ui-button ui-button--primary" to="/roles/nouveau">
          <Plus size={18} aria-hidden="true" /> Nouveau rôle
        </Link>}
      </div>} />
    <ListViews label="Statut du rôle" value={status} onChange={setStatus} views={countViews(filtered, { true: "Actifs", false: "Inactifs" }, (role) => String(role.active))} />
    <FilterBar result={results.length + (results.length > 1 ? " rôles" : " rôle")} onReset={search || status ? () => { setSearch(""); setStatus(""); } : undefined}
      search={<SearchInput label="Rechercher un rôle" placeholder="Nom ou code du rôle…" value={search} onChange={(event) => setSearch(event.target.value)} />} />
    <ListLayout>
      {results.length > 0 ? <DataTable key={search + "|" + status} caption="Rôles du portail" columns={columns} rows={results} rowKey={(role) => role.code} /> :
        <EmptyState title="Aucun rôle trouvé" description="Modifiez votre recherche ou le filtre de statut." />}
    </ListLayout>
  </div>;
}
