import type { ReactNode } from "react";
import { Navigate, Outlet, useLocation, useOutletContext } from "react-router-dom";
import { Alert, Button, Card, EmptyState, PortalLayout, Skeleton } from "@university/ui";
import { accountName, type Account } from "@university/mocks/accounts/models";
import { useAccounts } from "@university/mocks/accounts/useAccounts";
import { permissionsFor, roleLabel, type PortalRole } from "@university/mocks/roles/models";
import { useRoles } from "@university/mocks/roles/useRoles";
import { adminTasks } from "@university/mocks/portals/adminHome";
import { searchAdmin } from "@university/mocks/portals/search";
import { demoProfiles } from "@university/mocks/session/mockSession";
import { useNow } from "../../../shared/home/useNow";
import { adminTaskRights } from "../features/home/adminTaskRights";
import { useAdminSession } from "../features/session/AdminSessionProvider";
import { buildAdminNavigation } from "./adminNavigation";

interface AdminContext {
  profile: Account;
  accounts: readonly Account[];
  roles: readonly PortalRole[];
  canReadAccounts: boolean;
  canManage: boolean;
  canReadRoles: boolean;
  canManageRoles: boolean;
  canReadSessions: boolean;
  canRevokeSessions: boolean;
  canReadAudit: boolean;
  canReadSettings: boolean;
  canEditSettings: boolean;
  canReadReferences: boolean;
  canCreateReferences: boolean;
  canEditReferences: boolean;
  canArchiveReferences: boolean;
  canReadNumbering: boolean;
  canEditNumbering: boolean;
  canReadFlags: boolean;
  canEditFlags: boolean;
  canReadOperations: boolean;
  canReadJobs: boolean;
  canExecuteJobs: boolean;
  canReadIntegrations: boolean;
  canTestIntegrations: boolean;
  canReadMaintenance: boolean;
  canManageMaintenance: boolean;
  canReadWorkflows: boolean;
  canEditWorkflows: boolean;
  canReadRetention: boolean;
  canReadStudents: boolean;
  canManageEnrollments: boolean;
  canEditAcademicYears: boolean;
  canEditAcademicStructure: boolean;
  canReadTeachers: boolean;
  canEditTeachers: boolean;
  canAssignTeachers: boolean;
  canManageSubjects: boolean;
  canReadCurricula: boolean;
  canEditCurricula: boolean;
  canPublishCurricula: boolean;
  canReadOffers: boolean;
  canEditOffers: boolean;
  canOpenOffers: boolean;
  canReadSchedule: boolean;
  canEditSchedule: boolean;
  canPublishSchedule: boolean;
  canReadAttendance: boolean;
  canEditAttendance: boolean;
  canValidateAttendance: boolean;
  canCorrectAttendance: boolean;
  canReviewAbsenceProofs: boolean;
  canReadEvaluations: boolean;
  canEditEvaluations: boolean;
  canValidateGrades: boolean;
  canPublishGrades: boolean;
  canOverrideGrades: boolean;
  canReadExams: boolean;
  canEditExams: boolean;
  canPublishExams: boolean;
  canReadFinance: boolean;
  canConfigureFinance: boolean;
  canManageCharges: boolean;
  canManageInvoices: boolean;
  canRecordPayments: boolean;
  canValidatePayments: boolean;
  canRequestDiscount: boolean;
  canApproveDiscount: boolean;
  canApplyPenalty: boolean;
  canOperateCash: boolean;
  canSuperviseCash: boolean;
  canReadDocuments: boolean;
  canReadConfidentialDocuments: boolean;
  canDepositDocuments: boolean;
  canReviewDocuments: boolean;
  canArchiveDocuments: boolean;
  canConfigureDocuments: boolean;
  canGenerateDocuments: boolean;
  canPublishDocuments: boolean;
  canEditRetention: boolean;
  onSignOut: () => void;
}

export type AdminCapability = "canReadAccounts" | "canManage" | "canReadRoles" | "canManageRoles" | "canReadSessions" | "canReadAudit"
  | "canReadSettings" | "canReadReferences" | "canReadNumbering" | "canReadFlags" | "canReadOperations" | "canReadMaintenance" | "canReadWorkflows" | "canReadRetention" | "canReadStudents" | "canManageEnrollments" | "canEditAcademicYears" | "canEditAcademicStructure"
  | "canReadTeachers" | "canEditTeachers" | "canAssignTeachers" | "canManageSubjects" | "canReadCurricula" | "canEditCurricula"
  | "canReadOffers" | "canEditOffers" | "canReadSchedule" | "canEditSchedule" | "canReadAttendance"
  | "canReadEvaluations" | "canEditEvaluations" | "canReadExams" | "canReadFinance" | "canRecordPayments"
  | "canReadDocuments" | "canDepositDocuments" | "canGenerateDocuments";

export function useAdmin() {
  return useOutletContext<AdminContext>();
}

function ProtectedPortal({ id, onSignOut }: { id: string; onSignOut: () => void }) {
  const accountsQuery = useAccounts();
  const rolesQuery = useRoles();
  if (accountsQuery.isPending || rolesQuery.isPending) {
    return <main className="admin-session-state"><Card className="ui-panel"><Skeleton label="Chargement de la session" /></Card></main>;
  }
  if (accountsQuery.isError || rolesQuery.isError) return <main className="admin-session-state">
    <Alert tone="danger">La session de démonstration n’a pas pu être chargée.</Alert>
    <Button onClick={() => { void accountsQuery.refetch(); void rolesQuery.refetch(); }}>Réessayer</Button>
  </main>;

  const accounts = accountsQuery.data;
  const roles = rolesQuery.data;
  const profile = accounts.find((account) => account.id === id);
  if (!profile || profile.status !== "ACTIF" || !demoProfiles.some((demo) => demo.id === profile.id)) {
    return <main className="admin-session-state"><Card>
      <EmptyState title="Session indisponible" action={<Button onClick={onSignOut}>Revenir à la connexion</Button>} />
    </Card></main>;
  }

  const permissions = permissionsFor(profile.roles, roles);
  if (!permissions.has("admin.read")) return <main className="admin-session-state"><Card>
    <EmptyState title="Accès interdit" action={<Button onClick={onSignOut}>Revenir à la connexion</Button>} />
  </Card></main>;

  const canReadAccounts = permissions.has("user.read");
  const canManage = canReadAccounts && permissions.has("user.update");
  const canReadRoles = permissions.has("role.read");
  const canManageRoles = canReadRoles && permissions.has("role.update");
  const canReadSessions = permissions.has("session.read");
  const canReadAudit = permissions.has("audit.read");
  const canReadSettings = permissions.has("admin.settings.read");
  const canReadReferences = permissions.has("admin.references.read");
  const canReadNumbering = permissions.has("admin.numbering.read");
  const canReadFlags = permissions.has("admin.features.read");
  const canReadJobs = permissions.has("admin.jobs.read");
  const canReadIntegrations = permissions.has("admin.integrations.read");
  const canReadMaintenance = permissions.has("admin.maintenance.read") || permissions.has("admin.maintenance.manage");
  const canReadWorkflows = permissions.has("admin.workflows.read");
  const canReadRetention = permissions.has("admin.retention.read");
  const canReadStudents = permissions.has("student.read");
  const canReadTeachers = permissions.has("teacher.read");
  const canReadCurricula = canReadTeachers || permissions.has("curriculum.read");
  const canReadOffers = canReadTeachers || permissions.has("teaching.read");
  const canReadSchedule = permissions.has("schedule.read");
  const canReadAttendance = permissions.has("attendance.read");
  const canReadEvaluations = permissions.has("evaluation.read");
  const canReadExams = permissions.has("exam.read");
  const canReadFinance = permissions.has("finance.read");
  const canReadDocuments = permissions.has("document.read");
  const context: AdminContext = {
    profile, accounts, roles, canReadAccounts, canManage, canReadRoles, canManageRoles,
    canReadSessions, canRevokeSessions: canReadSessions && permissions.has("session.revoke"), canReadAudit, onSignOut,
    canReadSettings, canEditSettings: canReadSettings && permissions.has("admin.settings.update"),
    canReadReferences, canCreateReferences: canReadReferences && permissions.has("admin.references.create"),
    canEditReferences: canReadReferences && permissions.has("admin.references.update"),
    canArchiveReferences: canReadReferences && permissions.has("admin.references.archive"),
    canReadNumbering, canEditNumbering: canReadNumbering && permissions.has("admin.numbering.update"),
    canReadFlags, canEditFlags: canReadFlags && permissions.has("admin.features.update"),
    canReadOperations: canReadJobs || canReadIntegrations,
    canReadJobs, canExecuteJobs: canReadJobs && permissions.has("admin.jobs.execute"),
    canReadIntegrations, canTestIntegrations: canReadIntegrations && permissions.has("admin.integrations.test"),
    canReadMaintenance, canManageMaintenance: permissions.has("admin.maintenance.manage"),
    canReadWorkflows, canEditWorkflows: canReadWorkflows && permissions.has("admin.workflows.update"),
    canReadRetention, canEditRetention: canReadRetention && permissions.has("admin.retention.update"),
    canReadStudents, canManageEnrollments: canReadStudents && permissions.has("student.update"),
    canEditAcademicYears: canReadStudents && permissions.has("academic_year.update"),
    canEditAcademicStructure: canReadStudents && permissions.has("academic_structure.update"),
    canReadTeachers,
    canEditTeachers: canReadTeachers && permissions.has("teacher.update"),
    canAssignTeachers: canReadTeachers && permissions.has("teacher.assign"),
    canManageSubjects: canReadTeachers && permissions.has("subject.update"),
    canReadCurricula,
    canEditCurricula: canReadCurricula && permissions.has("curriculum.update"),
    canPublishCurricula: canReadCurricula && permissions.has("curriculum.publish"),
    canReadOffers,
    canEditOffers: canReadOffers && permissions.has("teaching.update"),
    canOpenOffers: canReadOffers && permissions.has("teaching.publish"),
    canReadSchedule,
    canEditSchedule: canReadSchedule && permissions.has("schedule.update"),
    canPublishSchedule: canReadSchedule && permissions.has("schedule.publish"),
    canReadAttendance,
    canEditAttendance: canReadAttendance && permissions.has("attendance.record"),
    canValidateAttendance: canReadAttendance && permissions.has("attendance.validate"),
    canCorrectAttendance: canReadAttendance && permissions.has("attendance.correct"),
    canReviewAbsenceProofs: canReadAttendance && permissions.has("attendance.justification.review"),
    canReadEvaluations,
    canEditEvaluations: canReadEvaluations && permissions.has("grade.update"),
    canValidateGrades: canReadEvaluations && permissions.has("grade.validate"),
    canPublishGrades: canReadEvaluations && permissions.has("grade.publish"),
    canOverrideGrades: canReadEvaluations && permissions.has("grade.override_locked"),
    canReadExams,
    canEditExams: canReadExams && permissions.has("exam.update"),
    canPublishExams: canReadExams && permissions.has("exam.publish"),
    canReadFinance,
    canConfigureFinance: canReadFinance && permissions.has("finance.configure"),
    canManageCharges: canReadFinance && permissions.has("finance.charge"),
    canManageInvoices: canReadFinance && permissions.has("finance.invoice"),
    canRecordPayments: canReadFinance && permissions.has("finance.payment.record"),
    canValidatePayments: canReadFinance && permissions.has("finance.payment.validate"),
    canRequestDiscount: canReadFinance && permissions.has("finance.discount.request"),
    canApproveDiscount: canReadFinance && permissions.has("finance.discount.approve"),
    canApplyPenalty: canReadFinance && permissions.has("finance.penalty.apply"),
    canOperateCash: canReadFinance && permissions.has("finance.cash.operate"),
    canSuperviseCash: canReadFinance && permissions.has("finance.cash.supervise"),
    canReadDocuments,
    canReadConfidentialDocuments: canReadDocuments && permissions.has("document.confidential"),
    canDepositDocuments: canReadDocuments && permissions.has("document.deposit"),
    canReviewDocuments: canReadDocuments && permissions.has("document.review"),
    canArchiveDocuments: canReadDocuments && permissions.has("document.archive"),
    canConfigureDocuments: canReadDocuments && permissions.has("document.configure"),
    canGenerateDocuments: canReadDocuments && permissions.has("document.generate"),
    canPublishDocuments: canReadDocuments && permissions.has("document.publish"),
  };
  return <AdminChrome context={context}><Outlet context={context} /></AdminChrome>;
}

// Séparé des pages : un compteur qui change ne relance pas l’écran en cours de saisie.
function AdminChrome({ context, children }: { context: AdminContext; children: ReactNode }) {
  const { profile, roles, onSignOut } = context;
  const { now } = useNow();
  useLocation();
  const counts = new Map<string, number>();
  try {
    for (const { section, count } of adminTasks(adminTaskRights(context), now)) counts.set(section, (counts.get(section) ?? 0) + count);
  } catch { /* Données illisibles : l’accueil le signale, le menu reste utilisable. */ }
  const { entries, footer, mobile } = buildAdminNavigation(context, counts);
  return <PortalLayout space="Administration" name={accountName(profile)}
    detail={profile.roles.map((role) => roleLabel(role, roles)).join(", ")}
    navigation={entries} footer={footer} mobile={mobile} searchHint="un étudiant, une facture, une rubrique" onSearch={(query) => searchAdmin(query, {
      students: context.canReadStudents, teachers: context.canReadTeachers, finance: context.canReadFinance,
      documents: { read: context.canReadDocuments, confidential: context.canReadConfidentialDocuments },
    })} onSignOut={onSignOut}>{children}</PortalLayout>;
}

export function AdminLayout() {
  const { session, signOut } = useAdminSession();
  const location = useLocation();
  if (!session) return <Navigate to="/connexion" replace state={{ from: location.pathname + location.search }} />;
  return <ProtectedPortal id={session.accountId} onSignOut={signOut} />;
}
