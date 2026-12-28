import type { PermissionCode } from "./permissions";

export const administratorCode = "ADMINISTRATEUR";

export interface PortalRole {
  code: string;
  label: string;
  description: string;
  system: boolean;
  active: boolean;
  permissions: PermissionCode[];
}

export interface RoleDetails {
  label: string;
  description: string;
  active: boolean;
}

export interface NewRole extends RoleDetails {
  code: string;
}

export interface PermissionChange {
  roleCode: string;
  permission: PermissionCode;
  enabled: boolean;
}

export function permissionsFor(assigned: readonly string[], catalog: readonly PortalRole[]) {
  return new Set(catalog.filter((role) => role.active && assigned.includes(role.code)).flatMap((role) => role.permissions));
}

export function roleLabel(code: string, catalog: readonly PortalRole[]) {
  return catalog.find((role) => role.code === code)?.label ?? code;
}

export function normalizeSearch(value: string) {
  return value.trim().normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("fr");
}
