import { Badge } from "@university/ui";
import { RoleBadge } from "../roles/RoleBadge";
import { useRoles } from "@university/mocks/roles/useRoles";
import { accountStatuses, type Account, type AccountStatus } from "@university/mocks/accounts/models";

export function StatusBadge({ status }: { status: AccountStatus }) {
  const { label, tone } = accountStatuses[status];
  return <Badge variant={tone}><span className="admin-status-dot" aria-hidden="true" />{label}</Badge>;
}

export function RoleBadges({ assigned }: { assigned: Account["roles"] }) {
  const { data: roles = [] } = useRoles();
  if (!assigned.length) return <span className="ui-muted">Aucun rôle</span>;
  return <div className="ui-inline">
    {assigned.map((code) => {
      const role = roles.find((entry) => entry.code === code);
      return role ? <RoleBadge key={code} role={role} /> : <Badge key={code}>{code}</Badge>;
    })}
  </div>;
}
