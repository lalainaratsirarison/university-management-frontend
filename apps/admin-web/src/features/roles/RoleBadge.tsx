import { Badge, type BadgeProps } from "@university/ui";
import { administratorCode, type PortalRole } from "@university/mocks/roles/models";

const roleTones: Record<string, BadgeProps["variant"]> = {
  DIRECTEUR: "info",
  SCOLARITE: "warning",
  ENSEIGNANT: "coral",
};

export function RoleBadge({ role, statusOnly = false }: { role: PortalRole; statusOnly?: boolean }) {
  if (statusOnly) return <Badge variant={role.active ? "success" : "default"}>{role.active ? "Actif" : "Inactif"}</Badge>;
  return <Badge variant={role.active ? roleTones[role.code] : "default"}
    className={role.code === administratorCode ? "admin-role-admin" : undefined}>
    {role.label}{role.active ? "" : " · inactif"}
  </Badge>;
}
