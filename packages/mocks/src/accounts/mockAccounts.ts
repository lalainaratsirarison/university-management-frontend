import { initialAccounts, studentAccountId } from "./fixtures";
import { accountName, type Account, type AccountDetails, type NewAccount } from "./models";
import { mockAudit } from "../audit/mockAudit";
import { mockRoles } from "../roles/mockRoles";

const storageKey = "inedit.admin.demo.accounts.v1";

function readAccounts(): Account[] {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [...initialAccounts];
  const accounts = JSON.parse(saved) as Account[];
  const student = initialAccounts.find(({ id }) => id === studentAccountId)!;
  return accounts.some(({ id, email }) => id === student.id || email === student.email) ? accounts : [...accounts, student];
}

function writeAccounts(accounts: Account[]) {
  localStorage.setItem(storageKey, JSON.stringify(accounts));
}

function normalizeDetails(details: AccountDetails): AccountDetails {
  const firstName = details.firstName.trim();
  const lastName = details.lastName.trim();
  const email = details.email.trim().toLowerCase();
  if (!firstName || !lastName) throw new Error("Renseignez le prénom et le nom.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Saisissez une adresse e-mail valide.");
  return {
    firstName, lastName, email,
    phone: details.phone.trim(),
    department: details.department,
    status: details.status,
    twoFactor: details.twoFactor,
  };
}

function assertUniqueEmail(accounts: readonly Account[], email: string, currentId?: string) {
  if (accounts.some((account) => account.id !== currentId && account.email === email)) {
    throw new Error("Un compte utilise déjà cette adresse e-mail.");
  }
}

function changeAccount(id: string, change: (account: Account, accounts: readonly Account[]) => Account) {
  const accounts = readAccounts();
  const index = accounts.findIndex((account) => account.id === id);
  if (index === -1) throw new Error("Ce compte n’existe plus dans la démonstration.");
  const result = change(accounts[index], accounts);
  accounts[index] = result;
  writeAccounts(accounts);
  return result;
}

export const mockAccounts = {
  list: readAccounts,

  async create(input: NewAccount, actorId: string): Promise<Account> {
    const accounts = readAccounts();
    const details = normalizeDetails(input);
    assertUniqueEmail(accounts, details.email);
    if (input.initialRole) mockRoles.assertAssignable(input.initialRole);
    const lastNumber = accounts.reduce((max, account) => Math.max(max, Number(account.id.slice(4))), 0);
    const account: Account = {
      ...details,
      id: "ADM-" + String(lastNumber + 1).padStart(3, "0"),
      roles: input.initialRole ? [input.initialRole] : [],
      createdAt: new Date().toISOString(),
      lastLogin: null,
      invitationPrepared: input.invitationPrepared,
    };
    writeAccounts([account, ...accounts]);
    mockAudit.record({ action: "ACCOUNT_CREATED", outcome: "success", actorId, subjectId: account.id, target: accountName(account) });
    return account;
  },

  async update(id: string, input: AccountDetails, actorId: string): Promise<Account> {
    const updated = changeAccount(id, (account, accounts) => {
      const details = normalizeDetails(input);
      assertUniqueEmail(accounts, details.email, id);
      if (id === actorId && details.status !== account.status) {
        throw new Error("Le statut de votre compte de démonstration ne peut pas être modifié depuis votre session.");
      }
      return { ...account, ...details };
    });
    mockAudit.record({ action: "ACCOUNT_UPDATED", outcome: "recorded", actorId, subjectId: id, target: accountName(updated) });
    return updated;
  },

  async assignRole(id: string, role: string, actorId: string): Promise<Account> {
    const assignedRole = mockRoles.assertAssignable(role);
    let changed = false;
    const updated = changeAccount(id, (account) => {
      if (account.roles.includes(role)) return account;
      changed = true;
      return { ...account, roles: [...account.roles, role] };
    });
    if (changed) mockAudit.record({ action: "ROLE_ASSIGNED", outcome: "recorded", actorId, subjectId: id, target: assignedRole.label,
      detail: "Rôle attribué au compte de " + accountName(updated) + "." });
    return updated;
  },

  recordLogin(id: string) {
    changeAccount(id, (account) => ({ ...account, lastLogin: new Date().toISOString() }));
  },

  async reset() {
    localStorage.removeItem(storageKey);
  },
};
