import { useId } from "react";
import { Toggle } from "@university/ui";
import type { PermissionCode } from "@university/mocks/roles/permissions";
import { administratorCode, type PermissionChange, type PortalRole } from "@university/mocks/roles/models";
import { RoleBadge } from "./RoleBadge";

export interface VisiblePermissionGroup {
  id: string;
  label: string;
  permissions: readonly { code: PermissionCode; label: string; description: string }[];
}

function cellKey(roleCode: string, permission: PermissionCode) {
  return roleCode + "|" + permission;
}

export function PermissionMatrix({ roles, groups, changes, readOnly, pending, onChange }: {
  roles: readonly PortalRole[];
  groups: readonly VisiblePermissionGroup[];
  changes: readonly PermissionChange[];
  readOnly: boolean;
  pending: boolean;
  onChange: (change: PermissionChange) => void;
}) {
  const matrixId = useId();
  const draft = new Map(changes.map(({ roleCode, permission, enabled }) => [cellKey(roleCode, permission), enabled]));

  return <div className="ui-table-scroll admin-permissions-scroll" role="region" tabIndex={0} aria-labelledby={matrixId}>
    <table className="ui-table admin-permissions-table">
      <caption id={matrixId} className="ui-visually-hidden">Matrice des permissions par rôle</caption>
      <thead><tr>
        <th scope="col">Permissions par catégorie</th>
        {roles.map((role) => <th key={role.code} scope="col">
          <RoleBadge role={role} />
          {role.code === administratorCode && <small>Accès protégé</small>}
        </th>)}
      </tr></thead>
      {groups.map(({ id, label, permissions }) => <tbody key={id}>
        <tr className="admin-permissions-group"><th scope="rowgroup" colSpan={roles.length + 1}>{label}</th></tr>
        {permissions.map(({ code, label: permissionLabel, description }) => <tr key={code}>
          <th scope="row"><strong>{permissionLabel}</strong><small className="ui-muted">{description}</small></th>
          {roles.map((role) => {
            const change = draft.get(cellKey(role.code, code));
            const disabled = readOnly || pending || !role.active || role.code === administratorCode;
            return <td key={role.code} className="admin-permission-cell" data-dirty={change !== undefined || undefined}>
              <Toggle aria-label={permissionLabel + " · " + role.label}
                checked={change ?? role.permissions.includes(code)} disabled={disabled}
                onChange={(event) => onChange({ roleCode: role.code, permission: code, enabled: event.target.checked })} />
            </td>;
          })}
        </tr>)}
      </tbody>)}
    </table>
  </div>;
}
