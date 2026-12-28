import { BookOpen, CalendarDays, ClipboardList, Database, Flag, HardDrive, Hash, ShieldEllipsis, GitFork, Workflow, Monitor, Settings, SlidersHorizontal, GraduationCap, LayoutDashboard, LayoutGrid, ListChecks, Megaphone, ShieldCheck, Users } from "lucide-react";
import type { NavigationEntry, NavigationItem } from "@university/ui";
import { Wallet } from "lucide-react";

export const adminNavigation = {
  dashboard: { to: "/", label: "Tableau de bord", icon: LayoutDashboard },
  accounts: { to: "/utilisateurs", label: "Utilisateurs", icon: Users },
  roles: { to: "/roles", label: "Rôles et permissions", icon: ShieldCheck },
  sessions: { to: "/sessions", label: "Sessions utilisateurs", icon: Monitor },
  audit: { to: "/audit", label: "Journal d’audit", icon: ClipboardList },
  settings: { to: "/parametres", label: "Paramètres système", icon: SlidersHorizontal },
  references: { to: "/referentiels", label: "Référentiels", icon: Database },
  numbering: { to: "/numerotation", label: "Numérotation automatique", icon: Hash },
  flags: { to: "/feature-flags", label: "Feature flags", icon: Flag },
  jobs: { to: "/jobs-integrations", label: "Jobs et intégrations", icon: Workflow },
  maintenance: { to: "/maintenance", label: "Maintenance et sauvegardes", icon: HardDrive },
  workflows: { to: "/workflows", label: "Workflows", icon: GitFork },
  retention: { to: "/retention", label: "Politiques de rétention", icon: ShieldEllipsis },
} satisfies Record<string, NavigationItem>;

export const managementNavigation = {
  academicYears: { to: "/annees-universitaires", label: "Années universitaires", icon: CalendarDays },
  students: { to: "/etudiants", label: "Étudiants", icon: GraduationCap },
  importStudents: { to: "/etudiants/import", label: "Import CSV des étudiants", icon: ClipboardList },
  annualEnrollment: { to: "/inscriptions-annuelles", label: "Inscription annuelle", icon: ListChecks },
  academicHistory: { to: "/historique-academique", label: "Historique académique", icon: BookOpen },
  schedule: { to: "/emploi-du-temps", label: "Emploi du temps", icon: CalendarDays },
  attendance: { to: "/presences", label: "Présences", icon: ListChecks },
  evaluations: { to: "/evaluations", label: "Évaluations et notes", icon: ListChecks },
  results: { to: "/resultats", label: "Résultats semestriels", icon: ListChecks },
  juries: { to: "/jurys", label: "Jurys et délibérations", icon: ClipboardList },
  reports: { to: "/bulletins", label: "Bulletins et relevés", icon: BookOpen },
  exams: { to: "/examens", label: "Examens", icon: CalendarDays },
  finance: { to: "/finance", label: "Vue financière", icon: Wallet },
  feeTypes: { to: "/finance/frais", label: "Types de frais", icon: ClipboardList },
  tariffs: { to: "/finance/tarifs", label: "Tarifs", icon: ClipboardList },
  charges: { to: "/finance/charges", label: "Charges étudiantes", icon: Wallet },
  installments: { to: "/finance/echeanciers", label: "Échéanciers", icon: CalendarDays },
  overdue: { to: "/finance/impayes", label: "Impayés", icon: ListChecks },
  invoices: { to: "/finance/factures", label: "Factures", icon: ClipboardList },
  payments: { to: "/finance/paiements", label: "Paiements", icon: Wallet },
  receipts: { to: "/finance/recus", label: "Reçus", icon: ClipboardList },
  refunds: { to: "/finance/remboursements", label: "Remboursements", icon: Wallet },
  discounts: { to: "/finance/remises", label: "Remises et exonérations", icon: Wallet },
  penalties: { to: "/finance/penalites", label: "Pénalités", icon: CalendarDays },
  cash: { to: "/finance/caisse", label: "Caisse", icon: Wallet },
  financeReports: { to: "/finance/rapports", label: "Rapports financiers", icon: ClipboardList },
  documents: { to: "/documents", label: "Registre documentaire", icon: BookOpen },
  documentReview: { to: "/documents/validations", label: "Vérifications", icon: ListChecks },
  documentTypes: { to: "/documents/types", label: "Types de documents", icon: ClipboardList },
  documentDeposit: { to: "/documents/depot", label: "Dépôt de document", icon: ClipboardList },
  documentTemplates: { to: "/documents/modeles", label: "Modèles documentaires", icon: ClipboardList },
  documentGeneration: { to: "/documents/generation", label: "Génération de PDF", icon: ClipboardList },
  faculties: { to: "/facultes", label: "Facultés", icon: Users },
  programs: { to: "/formations", label: "Formations", icon: BookOpen },
  classes: { to: "/classes", label: "Classes", icon: Users },
  teachers: { to: "/enseignants", label: "Enseignants", icon: Users },
  subjects: { to: "/matieres", label: "Matières", icon: BookOpen },
  units: { to: "/ues", label: "Unités d’enseignement", icon: BookOpen },
  curricula: { to: "/programmes", label: "Programmes pédagogiques", icon: ClipboardList },
  offers: { to: "/enseignements", label: "Enseignements", icon: BookOpen },
  announcements: { to: "/annonces", label: "Annonces", icon: Megaphone },
  components: { to: "/composants", label: "Composants", icon: LayoutGrid },
} satisfies Record<string, NavigationItem>;

export function buildAdminNavigation({ canReadAccounts, canReadRoles, canReadSessions, canReadAudit, canReadSettings, canReadReferences, canReadNumbering, canReadFlags, canReadOperations, canReadMaintenance, canReadWorkflows, canReadRetention, canReadStudents, canManageEnrollments, canReadTeachers, canReadCurricula, canReadOffers, canReadSchedule, canReadAttendance, canReadEvaluations, canReadExams, canReadFinance, canReadDocuments, canDepositDocuments, canGenerateDocuments, canManage }: {
  canReadAccounts: boolean;
  canReadRoles: boolean;
  canReadSessions: boolean;
  canReadAudit: boolean;
  canReadSettings: boolean;
  canReadReferences: boolean;
  canReadNumbering: boolean;
  canReadFlags: boolean;
  canReadOperations: boolean;
  canReadMaintenance: boolean;
  canReadWorkflows: boolean;
  canReadRetention: boolean;
  canReadStudents: boolean;
  canManageEnrollments: boolean;
  canReadTeachers: boolean;
  canReadCurricula: boolean;
  canReadOffers: boolean;
  canReadSchedule: boolean;
  canReadAttendance: boolean;
  canReadEvaluations: boolean;
  canReadExams: boolean;
  canReadFinance: boolean;
  canReadDocuments: boolean;
  canDepositDocuments: boolean;
  canGenerateDocuments: boolean;
  canManage: boolean;
}): NavigationEntry[] {
  const { dashboard, accounts, roles, sessions, audit, settings, references, numbering, flags, jobs, maintenance, workflows, retention } = adminNavigation;
  const { students, importStudents, annualEnrollment, academicHistory, academicYears, faculties, programs, classes,
    teachers, subjects, units, curricula, offers, schedule, attendance, evaluations, results, juries, reports, exams, announcements, components } = managementNavigation;
  const access: NavigationItem[] = [];
  if (canReadAccounts) access.push(accounts);
  if (canReadRoles) access.push(roles);
  if (canReadSessions) access.push(sessions);
  if (canReadAudit) access.push(audit);

  const administration = [canReadSettings && settings, canReadReferences && references, canReadNumbering && numbering, canReadFlags && flags,
    canReadOperations && jobs, canReadMaintenance && maintenance, canReadWorkflows && workflows, canReadRetention && retention]
    .filter((item) => item !== false);
  const entries: NavigationEntry[] = [dashboard];
  if (access.length) entries.push({ id: "access", label: "Comptes et sécurité", icon: ShieldCheck, items: access });
  const registrar = [canReadStudents && students, canManageEnrollments && annualEnrollment, canReadStudents && academicHistory,
    canManageEnrollments && importStudents, canReadStudents && academicYears, canReadStudents && faculties,
    canReadStudents && programs, canReadStudents && classes].filter((item) => item !== false);
  if (registrar.length) entries.push({ id: "registrar", label: "Scolarité", icon: GraduationCap, items: registrar });
  const teaching = [canReadTeachers && teachers, canReadTeachers && subjects, canReadCurricula && units,
    canReadCurricula && curricula, canReadOffers && offers, canReadSchedule && schedule, canReadAttendance && attendance,
    canReadEvaluations && evaluations, canReadEvaluations && results, canReadEvaluations && juries, canReadEvaluations && reports, canReadExams && exams]
    .filter((item) => item !== false);
  if (teaching.length) entries.push({ id: "teaching", label: "Pédagogie", icon: BookOpen, items: teaching });
  if (canReadFinance) {
    const { finance, feeTypes, tariffs, charges, installments, overdue, invoices, payments, receipts, refunds,
      discounts, penalties, cash, financeReports } = managementNavigation;
    entries.push({ id: "finance", label: "Scolarité financière", icon: Wallet,
      items: [finance, feeTypes, tariffs, charges, installments, overdue, invoices, payments, receipts, refunds, discounts, penalties, cash, financeReports] });
  }
  if (canReadDocuments) {
    const { documents, documentReview, documentTypes, documentDeposit, documentTemplates, documentGeneration } = managementNavigation;
    const items = [documents, documentReview, documentTypes, documentTemplates];
    if (canDepositDocuments) items.push(documentDeposit);
    if (canGenerateDocuments) items.push(documentGeneration);
    entries.push({ id: "documents", label: "Documents", icon: BookOpen, items });
  }
  if (canManage) entries.push(announcements, components);
  if (administration.length) entries.push({ id: "administration", label: "Administration", icon: Settings, items: administration });
  return entries;
}
