import type { BadgeProps } from "@university/ui";

export const accountStatuses = {
  ACTIF: { label: "Actif", tone: "success" },
  EN_ATTENTE: { label: "En attente", tone: "warning" },
  SUSPENDU: { label: "Suspendu", tone: "danger" },
} satisfies Record<string, { label: string; tone: BadgeProps["variant"] }>;

export type AccountStatus = keyof typeof accountStatuses;

export const departments = [
  "Direction des systèmes d’information",
  "Faculté des sciences et ingénierie",
  "Faculté de droit et gestion",
  "Faculté des lettres et langues",
  "Direction générale",
  "Service de scolarité",
] as const;

export interface AccountDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  status: AccountStatus;
  twoFactor: boolean;
}
export interface Account extends AccountDetails {
  id: string;
  roles: string[];
  createdAt: string;
  lastLogin: string | null;
  invitationPrepared: boolean;
}

export interface NewAccount extends AccountDetails {
  initialRole: string | null;
  invitationPrepared: boolean;
}

export function accountName(account: Pick<Account, "firstName" | "lastName">) {
  return account.firstName + " " + account.lastName;
}

export function isAccountStatus(value: string): value is AccountStatus {
  return Object.hasOwn(accountStatuses, value);
}
