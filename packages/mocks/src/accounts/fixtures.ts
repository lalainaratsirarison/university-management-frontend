import { departments, type Account } from "./models";

export const adminId = "ADM-001";
export const directorId = "ADM-002";
export const studentAccountId = "ETU-000";
export const teacherAccountId = "ADM-008";

function sample(
  id: string,
  firstName: string,
  lastName: string,
  email: string,
  role: string,
  department: (typeof departments)[number],
  options: Partial<Pick<Account, "status" | "twoFactor" | "lastLogin">> = {},
): Account {
  return {
    id, firstName, lastName, email, department,
    phone: "",
    roles: [role],
    status: "ACTIF",
    twoFactor: true,
    invitationPrepared: false,
    createdAt: "2025-03-04T08:00:00Z",
    lastLogin: "2025-03-18T06:42:00Z",
    ...options,
  };
}

export const initialAccounts: readonly Account[] = [
  sample(adminId, "Claire", "Moreau", "claire.moreau@example.test", "ADMINISTRATEUR", departments[0]),
  sample("ADM-003", "Julien", "Lefèvre", "julien.lefevre@example.test", "SCOLARITE", departments[1]),
  sample("ADM-004", "Sophie", "Bernard", "sophie.bernard@example.test", "ENSEIGNANT", departments[2]),
  sample("ADM-005", "Lucas", "Dubois", "lucas.dubois@example.test", "ETUDIANT", departments[3], { twoFactor: false }),
  sample("ADM-006", "Amina", "Benali", "amina.benali@example.test", "ETUDIANT", departments[2], {
    twoFactor: false, status: "SUSPENDU", lastLogin: null,
  }),
  sample(directorId, "Jean-Luc", "Moreau", "jean-luc.moreau@example.test", "DIRECTEUR", departments[4]),
  sample("ADM-007", "Miora", "Rabe", "miora.rabe@example.test", "SCOLARITE", departments[5], {
    status: "EN_ATTENTE", twoFactor: false, lastLogin: null,
  }),
  sample(teacherAccountId, "Marc", "Laurent", "marc.laurent@example.test", "ENSEIGNANT", departments[1]),
  sample(studentAccountId, "Mialy", "Rajaona", "mialy.rajaona@etu.example.test", "ETUDIANT", departments[1], {
    twoFactor: false, lastLogin: null,
  }),
];
