import { useState } from "react";
import { Grid2X2, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Breadcrumb, Button, Card, DataTable, EmptyState, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { RoleBadge } from "../../features/roles/RoleBadge";
import { normalizeSearch, type PortalRole } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function RolesPage() {
  const { accounts, roles, canManageRoles } = useAdmin();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const results = roles.filter((role) => normalizeSearch([role.label, role.code, role.description].join(" ")).includes(normalizeSearch(search))
    && (!status || String(role.active) === status));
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
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Administration", to: "/" }, { label: "Rôles" }]} />
    <PageHeader title="Rôles et permissions" description="Consultez les rôles attribués aux comptes et les droits associés."
      action={<div className="ui-inline">
        <Link className="ui-button ui-button--outline" to="/roles/matrice">
          <Grid2X2 size={18} aria-hidden="true" /> Matrice des permissions
        </Link>
        {canManageRoles && <Link className="ui-button ui-button--secondary" to="/roles/nouveau">
          <Plus size={18} aria-hidden="true" /> Nouveau rôle
        </Link>}
      </div>} />
    <Card className="admin-role-filters">
      <SearchInput label="Rechercher un rôle" placeholder="Nom ou code du rôle…" value={search}
        onChange={(event) => setSearch(event.target.value)} />
      <Select aria-label="Statut du rôle" value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="">Tous les statuts</option><option value="true">Actifs</option><option value="false">Inactifs</option>
      </Select>
    </Card>
    <Card className="admin-account-table">
      {results.length > 0 ? <DataTable key={search + "|" + status} caption="Rôles du portail"
        columns={columns} rows={results} rowKey={(role) => role.code} /> :
        <EmptyState title="Aucun rôle trouvé" description="Modifiez votre recherche ou le filtre de statut."
          action={<Button variant="outline" onClick={() => { setSearch(""); setStatus(""); }}>Réinitialiser les filtres</Button>} />}
    </Card>
  </div>;
}
