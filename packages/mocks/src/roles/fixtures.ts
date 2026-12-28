import { administratorCode, type PortalRole } from "./models";
import { permissionCodes } from "./permissions";

export const initialRoles: readonly PortalRole[] = [
  {
    code: administratorCode, label: "Administrateur", description: "Administration des comptes, des accès et de la plateforme.",
    system: true, active: true, permissions: [...permissionCodes],
  },
  {
    code: "DIRECTEUR", label: "Direction", description: "Consultation des comptes et des indicateurs.",
    system: true, active: true, permissions: ["admin.read", "user.read", "role.read", "student.read", "teacher.read", "schedule.read", "attendance.read", "evaluation.read", "exam.read", "finance.read", "document.read"],
  },
  {
    code: "SCOLARITE", label: "Scolarité", description: "Suivi administratif des étudiants et inscriptions.",
    system: true, active: true, permissions: ["student.read", "student.update", "schedule.read", "schedule.update", "grade.publish"],
  },
  {
    code: "ENSEIGNANT", label: "Enseignant", description: "Cours et évaluations des groupes attribués.",
    system: true, active: true, permissions: ["grade.update", "schedule.read", "attendance.record"],
  },
  {
    code: "ETUDIANT", label: "Étudiant", description: "Consultation du planning et des résultats personnels.",
    system: true, active: true, permissions: ["grade.read.self", "schedule.read"],
  },
];
