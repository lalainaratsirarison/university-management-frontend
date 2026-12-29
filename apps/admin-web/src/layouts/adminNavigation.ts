import { Banknote, ChartNoAxesColumn, ClipboardCheck, FileText, ReceiptText, Tags, BookOpen, CalendarDays, ClipboardList, Database, Flag, HardDrive, Hash, ShieldEllipsis, GitFork, Workflow, Monitor, Settings, SlidersHorizontal, GraduationCap, LayoutDashboard, LayoutGrid, ListChecks, Megaphone, ShieldCheck, Users } from "lucide-react";
import type { NavigationEntry, NavigationItem } from "@university/ui";
import { Wallet, type LucideIcon } from "lucide-react";

export const adminNavigation = {
  dashboard: { to: "/", label: "Accueil", icon: LayoutDashboard },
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
  students: { to: "/etudiants", label: "Dossiers étudiants", icon: GraduationCap },
  importStudents: { to: "/etudiants/import", label: "Import CSV", icon: ClipboardList },
  annualEnrollment: { to: "/inscriptions-annuelles", label: "Inscriptions annuelles", icon: ListChecks },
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

type RightKey = "canReadAccounts" | "canReadRoles" | "canReadSessions" | "canReadAudit" | "canReadSettings" | "canReadReferences"
  | "canReadNumbering" | "canReadFlags" | "canReadOperations" | "canReadMaintenance" | "canReadWorkflows" | "canReadRetention"
  | "canReadStudents" | "canManageEnrollments" | "canReadTeachers" | "canReadCurricula" | "canReadOffers" | "canReadSchedule"
  | "canReadAttendance" | "canReadEvaluations" | "canReadExams" | "canReadFinance" | "canReadDocuments" | "canDepositDocuments"
  | "canGenerateDocuments" | "canManage";
export type AdminNavigationRights = Record<RightKey, boolean>;

const pages = managementNavigation;
export const financeGroups = [
  { id: "follow-up", label: "Suivi", icon: ChartNoAxesColumn, pages: [pages.finance, pages.overdue, pages.financeReports] },
  { id: "collection", label: "Encaissement", icon: Banknote, pages: [pages.payments, pages.receipts, pages.refunds, pages.cash] },
  { id: "billing", label: "Facturation", icon: ReceiptText, pages: [pages.charges, pages.installments, pages.invoices, pages.discounts, pages.penalties] },
  { id: "pricing", label: "Tarifs", icon: Tags, pages: [pages.feeTypes, pages.tariffs] },
].map((group) => ({ ...group, to: group.pages[0].to })) satisfies (NavigationItem & { id: string })[];

function group(id: string, label: string, icon: LucideIcon, items: readonly (NavigationItem | false)[]): NavigationEntry[] {
  const allowed = items.filter((item) => item !== false);
  return allowed.length ? [{ id, label, icon, items: allowed }] : [];
}

function withCount<T extends NavigationEntry>(entry: T, counts: ReadonlyMap<string, number>): T {
  if (!("items" in entry)) return { ...entry, count: counts.get(entry.to) };
  const items = entry.items.map((item) => withCount(item, counts));
  return { ...entry, items, count: items.reduce((sum, { count = 0 }) => sum + count, 0) || undefined };
}

export function buildAdminNavigation(rights: AdminNavigationRights, counts: ReadonlyMap<string, number> = new Map()) {
  const admin = adminNavigation;
  const schedule = { ...pages.schedule, icon: CalendarDays };
  const attendance = { ...pages.attendance, icon: ClipboardCheck };
  const entries: NavigationEntry[] = [
    admin.dashboard,
    ...group("students", "Étudiants", GraduationCap, [rights.canReadStudents && pages.students,
      rights.canManageEnrollments && pages.annualEnrollment, rights.canReadStudents && pages.academicHistory,
      rights.canManageEnrollments && pages.importStudents]),
    ...group("teaching", "Pédagogie", BookOpen, [rights.canReadStudents && pages.programs, rights.canReadStudents && pages.classes,
      rights.canReadStudents && pages.faculties, rights.canReadTeachers && pages.teachers, rights.canReadTeachers && pages.subjects,
      rights.canReadCurricula && pages.units, rights.canReadCurricula && pages.curricula, rights.canReadOffers && pages.offers,
      rights.canReadStudents && pages.academicYears]),
    ...(rights.canReadSchedule ? [schedule] : []),
    ...(rights.canReadAttendance ? [attendance] : []),
    ...group("grades", "Notes et examens", ListChecks, [rights.canReadEvaluations && pages.evaluations, rights.canReadEvaluations && pages.results,
      rights.canReadEvaluations && pages.juries, rights.canReadEvaluations && pages.reports, rights.canReadExams && pages.exams]),
    ...(rights.canReadFinance ? group("finance", "Finance", Wallet, financeGroups) : []),
    ...(rights.canReadDocuments ? group("documents", "Documents", FileText, [pages.documents, pages.documentReview, pages.documentTypes,
      pages.documentTemplates, rights.canDepositDocuments && pages.documentDeposit, rights.canGenerateDocuments && pages.documentGeneration]) : []),
    ...(rights.canManage ? [pages.announcements] : []),
  ];
  const footer: NavigationEntry[] = [
    ...group("access", "Comptes et accès", ShieldCheck, [rights.canReadAccounts && admin.accounts, rights.canReadRoles && admin.roles,
      rights.canReadSessions && admin.sessions, rights.canReadAudit && admin.audit]),
    ...group("settings", "Réglages", Settings, [rights.canReadSettings && admin.settings, rights.canReadReferences && admin.references,
      rights.canReadNumbering && admin.numbering, rights.canReadFlags && admin.flags, rights.canReadOperations && admin.jobs,
      rights.canReadMaintenance && admin.maintenance, rights.canReadWorkflows && admin.workflows, rights.canReadRetention && admin.retention,
      rights.canManage && pages.components]),
  ];
  const shortcuts: readonly (NavigationItem | false)[] = [
    admin.dashboard,
    rights.canReadStudents && { ...pages.students, label: "Étudiants" },
    rights.canReadAttendance && attendance,
    rights.canReadFinance && { ...pages.finance, label: "Finance" },
    rights.canReadSchedule && { ...schedule, label: "Agenda" },
    rights.canReadDocuments && { ...pages.documents, label: "Documents", icon: FileText },
  ];
  return {
    entries: entries.map((entry) => withCount(entry, counts)), footer,
    mobile: shortcuts.filter((item) => item !== false).slice(0, 4).map((item) => withCount(item, counts)),
  };
}
