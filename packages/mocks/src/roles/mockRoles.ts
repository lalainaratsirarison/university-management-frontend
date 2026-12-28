import { mockAudit } from "../audit/mockAudit";
import { initialRoles } from "./fixtures";
import { administratorCode, normalizeSearch, type NewRole, type PermissionChange, type PortalRole, type RoleDetails } from "./models";
import { permissionCodes } from "./permissions";

const legacyKey = "inedit.admin.demo.roles.v1";
const priorKey = "inedit.admin.demo.roles.v2";
const financeKey = "inedit.admin.demo.roles.v3";
const documentKey = "inedit.admin.demo.roles.v4";
const storageKey = "inedit.admin.demo.roles.v5";

function readRoles(): PortalRole[] {
  const saved = localStorage.getItem(storageKey);
  const document = saved ? null : localStorage.getItem(documentKey);
  const finance = saved || document ? null : localStorage.getItem(financeKey);
  const prior = saved || document || finance ? null : localStorage.getItem(priorKey);
  const legacy = saved || document || finance || prior ? null : localStorage.getItem(legacyKey);
  const stored = saved ?? document ?? finance ?? prior ?? legacy;
  const roles: readonly PortalRole[] = stored ? JSON.parse(stored) as PortalRole[] : initialRoles;
  return roles.map((role) => {
    if (role.code === administratorCode) return { ...role, active: true, permissions: [...permissionCodes] };
    const rights = new Set(role.permissions);
    if (role.code === "DIRECTEUR" && legacy && rights.has("evaluation.read")) rights.add("exam.read");
    if (role.code === "DIRECTEUR" && (prior || legacy) && rights.has("student.read")) rights.add("finance.read");
    if (role.code === "DIRECTEUR" && (finance || prior || legacy) && rights.has("student.read")) rights.add("document.read");
    if (role.code === "ENSEIGNANT" && !saved && rights.has("grade.update")) rights.add("attendance.record");
    return { ...role, permissions: [...rights] };
  });
}

function writeRoles(roles: readonly PortalRole[]) {
  localStorage.setItem(storageKey, JSON.stringify(roles));
}

function validateDetails(input: RoleDetails, roles: readonly PortalRole[], code: string): RoleDetails {
  const label = input.label.trim();
  const description = input.description.trim();
  if (!label || label.length > 64) throw new Error("Renseignez un nom de rôle de 64 caractères au maximum.");
  if (description.length > 250) throw new Error("Limitez la description à 250 caractères.");
  if (roles.some((role) => role.code !== code && normalizeSearch(role.label) === normalizeSearch(label))) {
    throw new Error("Un rôle porte déjà ce nom.");
  }
  return { label, description, active: input.active };
}

function editableRole(roles: readonly PortalRole[], code: string) {
  const role = roles.find((entry) => entry.code === code);
  if (!role) throw new Error("Ce rôle n’existe plus dans la démonstration.");
  if (role.code === administratorCode) throw new Error("Le rôle Administrateur est protégé.");
  return role;
}

export const mockRoles = {
  list: readRoles,

  assertAssignable(code: string) {
    const role = readRoles().find((entry) => entry.code === code && entry.active);
    if (!role) throw new Error("Le rôle sélectionné est inactif ou indisponible.");
    return role;
  },

  async create(input: NewRole, actorId: string) {
    const roles = readRoles();
    const code = input.code.trim().toUpperCase();
    if (!/^[A-Z][A-Z0-9_]{1,31}$/.test(code)) {
      throw new Error("Utilisez un code de 2 à 32 caractères composé de lettres, chiffres ou tirets bas, commençant par une lettre.");
    }
    if (roles.some((role) => role.code === code)) throw new Error("Un rôle utilise déjà ce code.");
    const role: PortalRole = { code, ...validateDetails(input, roles, code), system: false, permissions: [] };
    writeRoles([...roles, role]);
    mockAudit.record({ action: "ROLE_CREATED", outcome: "success", actorId, target: role.label });
    return role;
  },

  async update(code: string, input: RoleDetails, actorId: string) {
    const roles = readRoles();
    const existing = editableRole(roles, code);
    const role: PortalRole = { ...existing, ...validateDetails(input, roles, code) };
    writeRoles(roles.map((entry) => entry.code === code ? role : entry));
    mockAudit.record({ action: "ROLE_UPDATED", outcome: "recorded", actorId, target: role.label });
    return role;
  },

  async applyPermissions(changes: readonly PermissionChange[], actorId: string) {
    const roles = readRoles();
    const touchedRoles = new Set<PortalRole>();
    for (const { roleCode, permission, enabled } of changes) {
      const role = editableRole(roles, roleCode);
      if (!role.active) throw new Error("Réactivez le rôle « " + role.label + " » avant de modifier ses permissions.");
      if (!permissionCodes.includes(permission)) throw new Error("Une permission n’est plus disponible.");
      if (enabled === role.permissions.includes(permission)) continue;
      if (enabled) role.permissions.push(permission);
      else role.permissions = role.permissions.filter((code) => code !== permission);
      touchedRoles.add(role);
    }
    if (!touchedRoles.size) return;
    writeRoles(roles);
    for (const role of touchedRoles) {
      mockAudit.record({ action: "PERMISSION_CHANGED", outcome: "recorded", actorId, target: role.label });
    }
  },

  reset() {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(documentKey);
    localStorage.removeItem(financeKey);
    localStorage.removeItem(priorKey);
    localStorage.removeItem(legacyKey);
  },
};
