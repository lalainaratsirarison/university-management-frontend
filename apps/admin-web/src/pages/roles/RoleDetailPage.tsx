import { useMutation } from "@tanstack/react-query";
import { Grid2X2 } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Card, EmptyState, PageHeader, Panel } from "@university/ui";
import { administratorCode, type PortalRole } from "@university/mocks/roles/models";
import { mockRoles } from "@university/mocks/roles/mockRoles";
import { permissionGroups } from "@university/mocks/roles/permissions";
import { RoleBadge } from "../../features/roles/RoleBadge";
import { RoleForm } from "../../features/roles/RoleForm";
import { useRefreshRoles } from "@university/mocks/roles/useRoles";
import { useAdmin } from "../../layouts/AdminLayout";

function RoleDetails({ role }: { role: PortalRole }) {
  const { profile, accounts, canManageRoles } = useAdmin();
  const location = useLocation();
  const refreshRoles = useRefreshRoles();
  const edit = useMutation({
    mutationFn: (input: Pick<PortalRole, "label" | "description" | "active">) => mockRoles.update(role.code, input, profile.id),
    onSuccess: refreshRoles,
  });
  const notice = edit.isSuccess ? "Rôle modifié." : location.state?.notice;
  const assigned = accounts.filter((account) => account.roles.includes(role.code)).length;
  const isProtected = role.code === administratorCode;

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Administration", to: "/" }, { label: "Rôles", to: "/roles" }, { label: role.label }]} />
    <PageHeader title={role.label} description={role.description || undefined}
      context={<><Badge>{role.system ? "Rôle système" : "Rôle personnalisé"}</Badge><RoleBadge role={role} statusOnly /></>}
      action={<Link className="ui-button ui-button--outline" to={"/roles/matrice?role=" + encodeURIComponent(role.code)}>
        <Grid2X2 size={18} aria-hidden="true" /> Voir dans la matrice
      </Link>} />
    {typeof notice === "string" && <Alert tone="success">{notice}</Alert>}
    <div className="admin-account-edit-grid">
      <Panel title="Accès attribués">
        <dl className="admin-record-values">
          <div><dt>Code</dt><dd><code>{role.code}</code></dd></div>
          <div><dt>Comptes associés</dt><dd>{assigned}</dd></div>
          <div><dt>Permissions</dt><dd>{role.permissions.length}</dd></div>
        </dl>
        {role.permissions.length > 0 && <ul className="admin-role-permissions">
          {permissionGroups.flatMap(({ permissions }) => permissions.filter(({ code }) => role.permissions.includes(code)))
            .map(({ code, label }) => <li key={code}>{label}</li>)}
        </ul>}
      </Panel>
      <Panel title="Informations du rôle">
        {isProtected ? <Alert>Le rôle Administrateur est protégé et conserve l’accès complet à la démonstration.</Alert> :
          canManageRoles ? <RoleForm role={role} pending={edit.isPending} error={edit.error?.message} onSubmit={(input) => edit.mutate(input)} /> :
          <p>Vous consultez ce rôle en lecture seule.</p>}
      </Panel>
    </div>
  </div>;
}

export function RoleDetailPage() {
  const { id } = useParams();
  const { roles } = useAdmin();
  const role = roles.find((entry) => entry.code === id);
  if (!role) return <Card><EmptyState title="Rôle introuvable" action={<Link to="/roles">Retour aux rôles</Link>} /></Card>;
  return <RoleDetails key={role.code} role={role} />;
}
