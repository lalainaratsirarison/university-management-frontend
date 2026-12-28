import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Skeleton, ThemeProvider } from "@university/ui";
import { AdminSessionProvider } from "./features/session/AdminSessionProvider";
import { AdminLayout } from "./layouts/AdminLayout";
import { RequireManagement } from "./layouts/RequireManagement";
import { adminNavigation, managementNavigation } from "./layouts/adminNavigation";
import { AccountCreatePage } from "./pages/accounts/AccountCreatePage";
import { AccountDetailPage } from "./pages/accounts/AccountDetailPage";
import { AccountEditPage } from "./pages/accounts/AccountEditPage";
import { AccountActivityPage } from "./pages/accounts/AccountActivityPage";
import { AccountSessionsPage } from "./pages/accounts/AccountSessionsPage";
import { AuditPage } from "./pages/audit/AuditPage";
import { PersonalSessionsPage } from "./pages/sessions/PersonalSessionsPage";
import { SessionsPage } from "./pages/sessions/SessionsPage";
import { AccountsPage } from "./pages/accounts/AccountsPage";
import { AnnouncementsPage } from "./pages/AnnouncementsPage";
import { ComponentCatalogPage } from "./pages/ComponentCatalogPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ForbiddenPage } from "./pages/ForbiddenPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SystemSettingsPage } from "./pages/administration/SystemSettingsPage";
import { FeatureFlagsPage } from "./pages/administration/FeatureFlagsPage";
import { JobsIntegrationsPage } from "./pages/administration/JobsIntegrationsPage";
import { MaintenanceBackupsPage } from "./pages/administration/MaintenanceBackupsPage";
import { RetentionPoliciesPage } from "./pages/administration/RetentionPoliciesPage";
import { WorkflowsPage } from "./pages/administration/WorkflowsPage";
import { NumberingPage } from "./pages/administration/NumberingPage";
import { ReferencesPage } from "./pages/administration/ReferencesPage";
import { RolesPage } from "./pages/roles/RolesPage";
import { RoleCreatePage } from "./pages/roles/RoleCreatePage";
import { RoleDetailPage } from "./pages/roles/RoleDetailPage";
import { PermissionsPage } from "./pages/roles/PermissionsPage";
import { AcademicYearsPage } from "./pages/academic-years/AcademicYearsPage";
import { AcademicYearCreatePage } from "./pages/academic-years/AcademicYearCreatePage";
import { AcademicYearDetailPage } from "./pages/academic-years/AcademicYearDetailPage";
import { AcademicYearEditPage } from "./pages/academic-years/AcademicYearEditPage";
const AcademicCalendarPage = lazy(() => import("./pages/academic-years/AcademicCalendarPage")
  .then(({ AcademicCalendarPage }) => ({ default: AcademicCalendarPage })));
const FacultiesPage = lazy(() => import("./pages/FacultiesPage").then(({ FacultiesPage }) => ({ default: FacultiesPage })));
const ProgramsPage = lazy(() => import("./pages/academic-structure/ProgramsPage").then(({ ProgramsPage }) => ({ default: ProgramsPage })));
const ProgramDetailPage = lazy(() => import("./pages/academic-structure/ProgramDetailPage").then(({ ProgramDetailPage }) => ({ default: ProgramDetailPage })));
const ProgramLevelsPage = lazy(() => import("./pages/academic-structure/ProgramLevelsPage").then(({ ProgramLevelsPage }) => ({ default: ProgramLevelsPage })));
const ClassesPage = lazy(() => import("./pages/academic-structure/ClassesPage").then(({ ClassesPage }) => ({ default: ClassesPage })));
const ClassDetailPage = lazy(() => import("./pages/academic-structure/ClassDetailPage").then(({ ClassDetailPage }) => ({ default: ClassDetailPage })));
const ClassCreatePage = lazy(() => import("./pages/academic-structure/ClassCreatePage").then(({ ClassCreatePage }) => ({ default: ClassCreatePage })));
const ClassWavesPage = lazy(() => import("./pages/academic-structure/ClassWavesPage").then(({ ClassWavesPage }) => ({ default: ClassWavesPage })));
const WaveGroupsPage = lazy(() => import("./pages/academic-structure/WaveGroupsPage").then(({ WaveGroupsPage }) => ({ default: WaveGroupsPage })));
const TeachersPage = lazy(() => import("./pages/teachers/TeachersPage").then(({ TeachersPage }) => ({ default: TeachersPage })));
const TeacherDetailPage = lazy(() => import("./pages/teachers/TeacherDetailPage").then(({ TeacherDetailPage }) => ({ default: TeacherDetailPage })));
const TeacherCreatePage = lazy(() => import("./pages/teachers/TeacherCreatePage").then(({ TeacherCreatePage }) => ({ default: TeacherCreatePage })));
const TeacherEditPage = lazy(() => import("./pages/teachers/TeacherEditPage").then(({ TeacherEditPage }) => ({ default: TeacherEditPage })));
const TeacherAssignmentsPage = lazy(() => import("./pages/teachers/TeacherAssignmentsPage").then(({ TeacherAssignmentsPage }) => ({ default: TeacherAssignmentsPage })));
const TeacherAssignmentCreatePage = lazy(() => import("./pages/teachers/TeacherAssignmentCreatePage")
  .then(({ TeacherAssignmentCreatePage }) => ({ default: TeacherAssignmentCreatePage })));
const SubjectsPage = lazy(() => import("./pages/teaching/SubjectsPage").then(({ SubjectsPage }) => ({ default: SubjectsPage })));
const SubjectCreatePage = lazy(() => import("./pages/teaching/SubjectCreatePage").then(({ SubjectCreatePage }) => ({ default: SubjectCreatePage })));
const SubjectDetailPage = lazy(() => import("./pages/teaching/SubjectDetailPage").then(({ SubjectDetailPage }) => ({ default: SubjectDetailPage })));
const SubjectEditPage = lazy(() => import("./pages/teaching/SubjectEditPage").then(({ SubjectEditPage }) => ({ default: SubjectEditPage })));
const UnitsPage = lazy(() => import("./pages/teaching/UnitsPage").then(({ UnitsPage }) => ({ default: UnitsPage })));
const UnitCreatePage = lazy(() => import("./pages/teaching/UnitCreatePage").then(({ UnitCreatePage }) => ({ default: UnitCreatePage })));
const UnitDetailPage = lazy(() => import("./pages/teaching/UnitDetailPage").then(({ UnitDetailPage }) => ({ default: UnitDetailPage })));
const UnitEditPage = lazy(() => import("./pages/teaching/UnitEditPage").then(({ UnitEditPage }) => ({ default: UnitEditPage })));
const CurriculaPage = lazy(() => import("./pages/teaching/CurriculaPage").then(({ CurriculaPage }) => ({ default: CurriculaPage })));
const CurriculumCreatePage = lazy(() => import("./pages/teaching/CurriculumCreatePage").then(({ CurriculumCreatePage }) => ({ default: CurriculumCreatePage })));
const CurriculumDetailPage = lazy(() => import("./pages/teaching/CurriculumDetailPage").then(({ CurriculumDetailPage }) => ({ default: CurriculumDetailPage })));
const OffersPage = lazy(() => import("./pages/teaching/OffersPage").then(({ OffersPage }) => ({ default: OffersPage })));
const OfferCreatePage = lazy(() => import("./pages/teaching/OfferCreatePage").then(({ OfferCreatePage }) => ({ default: OfferCreatePage })));
const OfferDetailPage = lazy(() => import("./pages/teaching/OfferDetailPage").then(({ OfferDetailPage }) => ({ default: OfferDetailPage })));
const SchedulePage = lazy(() => import("./pages/SchedulePage").then(({ SchedulePage }) => ({ default: SchedulePage })));
const RoomsPage = lazy(() => import("./pages/scheduling/RoomsPage").then(({ RoomsPage }) => ({ default: RoomsPage })));
const RoomDetailPage = lazy(() => import("./pages/scheduling/RoomDetailPage").then(({ RoomDetailPage }) => ({ default: RoomDetailPage })));
const SlotsPage = lazy(() => import("./pages/scheduling/SlotsPage").then(({ SlotsPage }) => ({ default: SlotsPage })));
const AvailabilityPage = lazy(() => import("./pages/scheduling/AvailabilityPage").then(({ AvailabilityPage }) => ({ default: AvailabilityPage })));
const SessionCreatePage = lazy(() => import("./pages/scheduling/SessionCreatePage").then(({ SessionCreatePage }) => ({ default: SessionCreatePage })));
const ScheduleIssuesPage = lazy(() => import("./pages/scheduling/ScheduleIssuesPage").then(({ ScheduleIssuesPage }) => ({ default: ScheduleIssuesPage })));
const ScheduleVersionsPage = lazy(() => import("./pages/scheduling/ScheduleVersionsPage").then(({ ScheduleVersionsPage }) => ({ default: ScheduleVersionsPage })));
const OccurrencesPage = lazy(() => import("./pages/scheduling/OccurrencesPage").then(({ OccurrencesPage }) => ({ default: OccurrencesPage })));
const OccurrenceEditPage = lazy(() => import("./pages/scheduling/OccurrenceEditPage").then(({ OccurrenceEditPage }) => ({ default: OccurrenceEditPage })));
const AttendancePage = lazy(() => import("./pages/attendance/AttendancePage").then(({ AttendancePage }) => ({ default: AttendancePage })));
const AttendanceSheetPage = lazy(() => import("./pages/attendance/AttendanceSheetPage").then(({ AttendanceSheetPage }) => ({ default: AttendanceSheetPage })));
const AbsenceProofsPage = lazy(() => import("./pages/attendance/AbsenceProofsPage").then(({ AbsenceProofsPage }) => ({ default: AbsenceProofsPage })));
const AttendanceStatisticsPage = lazy(() => import("./pages/attendance/AttendanceStatisticsPage").then(({ AttendanceStatisticsPage }) => ({ default: AttendanceStatisticsPage })));
const AttendanceAlertsPage = lazy(() => import("./pages/attendance/AttendanceAlertsPage").then(({ AttendanceAlertsPage }) => ({ default: AttendanceAlertsPage })));
const EvaluationsPage = lazy(() => import("./pages/evaluations/EvaluationsPage").then(({ EvaluationsPage }) => ({ default: EvaluationsPage })));
const EvaluationDetailPage = lazy(() => import("./pages/evaluations/EvaluationDetailPage").then(({ EvaluationDetailPage }) => ({ default: EvaluationDetailPage })));
const EvaluationCreatePage = lazy(() => import("./pages/evaluations/EvaluationCreatePage").then(({ EvaluationCreatePage }) => ({ default: EvaluationCreatePage })));
const EvaluationEditPage = lazy(() => import("./pages/evaluations/EvaluationEditPage").then(({ EvaluationEditPage }) => ({ default: EvaluationEditPage })));
const EvaluationGradesPage = lazy(() => import("./pages/evaluations/EvaluationGradesPage").then(({ EvaluationGradesPage }) => ({ default: EvaluationGradesPage })));
const GradesPage = lazy(() => import("./pages/evaluations/GradesPage").then(({ GradesPage }) => ({ default: GradesPage })));
const ResultsPage = lazy(() => import("./pages/ResultsPage").then(({ ResultsPage }) => ({ default: ResultsPage })));
const PublishedGradesPage = lazy(() => import("./pages/evaluations/PublishedGradesPage").then(({ PublishedGradesPage }) => ({ default: PublishedGradesPage })));
const JuriesPage = lazy(() => import("./pages/results/JuriesPage").then(({ JuriesPage }) => ({ default: JuriesPage })));
const JuryDetailPage = lazy(() => import("./pages/results/JuryDetailPage").then(({ JuryDetailPage }) => ({ default: JuryDetailPage })));
const ReportsPage = lazy(() => import("./pages/results/ReportsPage").then(({ ReportsPage }) => ({ default: ReportsPage })));
const ReportDetailPage = lazy(() => import("./pages/results/ReportDetailPage").then(({ ReportDetailPage }) => ({ default: ReportDetailPage })));
const TranscriptPage = lazy(() => import("./pages/results/TranscriptPage").then(({ TranscriptPage }) => ({ default: TranscriptPage })));
const ExamsPage = lazy(() => import("./pages/exams/ExamsPage").then(({ ExamsPage }) => ({ default: ExamsPage })));
const ExamSessionsPage = lazy(() => import("./pages/exams/ExamSessionsPage").then(({ ExamSessionsPage }) => ({ default: ExamSessionsPage })));
const ExamSessionDetailPage = lazy(() => import("./pages/exams/ExamSessionDetailPage").then(({ ExamSessionDetailPage }) => ({ default: ExamSessionDetailPage })));
const ExamDetailPage = lazy(() => import("./pages/exams/ExamDetailPage").then(({ ExamDetailPage }) => ({ default: ExamDetailPage })));
const ExamPaperPage = lazy(() => import("./pages/exams/ExamPaperPage").then(({ ExamPaperPage }) => ({ default: ExamPaperPage })));
const ExamNoticePage = lazy(() => import("./pages/exams/ExamNoticePage").then(({ ExamNoticePage }) => ({ default: ExamNoticePage })));
const ExamRollPage = lazy(() => import("./pages/exams/ExamRollPage").then(({ ExamRollPage }) => ({ default: ExamRollPage })));
const FinancePage = lazy(() => import("./pages/finance/FinancePage").then(({ FinancePage }) => ({ default: FinancePage })));
const FeeTypesPage = lazy(() => import("./pages/finance/FeeTypesPage").then(({ FeeTypesPage }) => ({ default: FeeTypesPage })));
const TariffsPage = lazy(() => import("./pages/finance/TariffsPage").then(({ TariffsPage }) => ({ default: TariffsPage })));
const ChargesPage = lazy(() => import("./pages/finance/ChargesPage").then(({ ChargesPage }) => ({ default: ChargesPage })));
const ChargeDetailPage = lazy(() => import("./pages/finance/ChargeDetailPage").then(({ ChargeDetailPage }) => ({ default: ChargeDetailPage })));
const SchedulesPage = lazy(() => import("./pages/finance/SchedulesPage").then(({ SchedulesPage }) => ({ default: SchedulesPage })));
const ScheduleDetailPage = lazy(() => import("./pages/finance/ScheduleDetailPage").then(({ ScheduleDetailPage }) => ({ default: ScheduleDetailPage })));
const OverdueChargesPage = lazy(() => import("./pages/finance/OverdueChargesPage").then(({ OverdueChargesPage }) => ({ default: OverdueChargesPage })));
const InvoicesPage = lazy(() => import("./pages/finance/InvoicesPage").then(({ InvoicesPage }) => ({ default: InvoicesPage })));
const InvoiceDetailPage = lazy(() => import("./pages/finance/InvoiceDetailPage").then(({ InvoiceDetailPage }) => ({ default: InvoiceDetailPage })));
const PaymentsPage = lazy(() => import("./pages/finance/PaymentsPage").then(({ PaymentsPage }) => ({ default: PaymentsPage })));
const PaymentDetailPage = lazy(() => import("./pages/finance/PaymentDetailPage").then(({ PaymentDetailPage }) => ({ default: PaymentDetailPage })));
const PaymentCreatePage = lazy(() => import("./pages/finance/PaymentCreatePage").then(({ PaymentCreatePage }) => ({ default: PaymentCreatePage })));
const ReceiptsPage = lazy(() => import("./pages/finance/ReceiptsPage").then(({ ReceiptsPage }) => ({ default: ReceiptsPage })));
const ReceiptDetailPage = lazy(() => import("./pages/finance/ReceiptDetailPage").then(({ ReceiptDetailPage }) => ({ default: ReceiptDetailPage })));
const RefundsPage = lazy(() => import("./pages/finance/RefundsPage").then(({ RefundsPage }) => ({ default: RefundsPage })));
const DiscountsPage = lazy(() => import("./pages/finance/DiscountsPage").then(({ DiscountsPage }) => ({ default: DiscountsPage })));
const PenaltiesPage = lazy(() => import("./pages/finance/PenaltiesPage").then(({ PenaltiesPage }) => ({ default: PenaltiesPage })));
const CashSessionsPage = lazy(() => import("./pages/finance/CashSessionsPage").then(({ CashSessionsPage }) => ({ default: CashSessionsPage })));
const CashSessionDetailPage = lazy(() => import("./pages/finance/CashSessionDetailPage").then(({ CashSessionDetailPage }) => ({ default: CashSessionDetailPage })));
const FinanceReportsPage = lazy(() => import("./pages/finance/FinanceReportsPage").then(({ FinanceReportsPage }) => ({ default: FinanceReportsPage })));
const DocumentsPage = lazy(() => import("./pages/documents/DocumentsPage").then(({ DocumentsPage }) => ({ default: DocumentsPage })));
const DocumentReviewPage = lazy(() => import("./pages/documents/DocumentReviewPage").then(({ DocumentReviewPage }) => ({ default: DocumentReviewPage })));
const DocumentTypesPage = lazy(() => import("./pages/documents/DocumentTypesPage").then(({ DocumentTypesPage }) => ({ default: DocumentTypesPage })));
const DocumentDepositPage = lazy(() => import("./pages/documents/DocumentDepositPage").then(({ DocumentDepositPage }) => ({ default: DocumentDepositPage })));
const DocumentDetailPage = lazy(() => import("./pages/documents/DocumentDetailPage").then(({ DocumentDetailPage }) => ({ default: DocumentDetailPage })));
const DocumentTemplatesPage = lazy(() => import("./pages/documents/DocumentTemplatesPage").then(({ DocumentTemplatesPage }) => ({ default: DocumentTemplatesPage })));
const DocumentGenerationPage = lazy(() => import("./pages/documents/DocumentGenerationPage").then(({ DocumentGenerationPage }) => ({ default: DocumentGenerationPage })));

const StudentsPage = lazy(() => import("./pages/StudentsPage").then(({ StudentsPage }) => ({ default: StudentsPage })));
const StudentDetailPage = lazy(() => import("./pages/StudentDetailPage").then(({ StudentDetailPage }) => ({ default: StudentDetailPage })));

const AnnualEnrollmentPage = lazy(() => import("./pages/AnnualEnrollmentPage").then(({ AnnualEnrollmentPage }) => ({ default: AnnualEnrollmentPage })));
const AcademicHistoryPage = lazy(() => import("./pages/AcademicHistoryPage").then(({ AcademicHistoryPage }) => ({ default: AcademicHistoryPage })));

const StudentCreatePage = lazy(() => import("./pages/StudentCreatePage").then(({ StudentCreatePage }) => ({ default: StudentCreatePage })));
const StudentEditPage = lazy(() => import("./pages/StudentEditPage").then(({ StudentEditPage }) => ({ default: StudentEditPage })));
const StudentImportPage = lazy(() => import("./pages/StudentImportPage").then(({ StudentImportPage }) => ({ default: StudentImportPage })));

export default function App() {
  return (
    <ThemeProvider>
      <AdminSessionProvider>
        <Routes>
          <Route path="/login" element={<Navigate to="/connexion" replace />} />
          <Route path="/connexion" element={<LoginPage />} />

          <Route element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route element={<RequireManagement capability="canReadAccounts" />}>
              <Route path={adminNavigation.accounts.to} element={<AccountsPage />} />
              <Route path="/utilisateurs/:id" element={<AccountDetailPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadRoles" />}>
              <Route path={adminNavigation.roles.to} element={<RolesPage />} />
              <Route path="/roles/matrice" element={<PermissionsPage />} />
              <Route path="/roles/:id" element={<RoleDetailPage />} />
            </Route>
            <Route element={<RequireManagement capability="canManageRoles" />}>
              <Route path="/roles/nouveau" element={<RoleCreatePage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadSessions" />}>
              <Route path={adminNavigation.sessions.to} element={<SessionsPage />} />
              <Route path="/utilisateurs/:id/sessions" element={<AccountSessionsPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadAudit" />}>
              <Route path={adminNavigation.audit.to} element={<AuditPage />} />
              <Route path="/utilisateurs/:id/activite" element={<AccountActivityPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadSettings" />}>
              <Route path={adminNavigation.settings.to} element={<SystemSettingsPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadReferences" />}>
              <Route path={adminNavigation.references.to} element={<ReferencesPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadNumbering" />}>
              <Route path={adminNavigation.numbering.to} element={<NumberingPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadFlags" />}>
              <Route path={adminNavigation.flags.to} element={<FeatureFlagsPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadOperations" />}>
              <Route path={adminNavigation.jobs.to} element={<JobsIntegrationsPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadMaintenance" />}>
              <Route path={adminNavigation.maintenance.to} element={<MaintenanceBackupsPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadWorkflows" />}>
              <Route path={adminNavigation.workflows.to} element={<WorkflowsPage />} />
            </Route>
            <Route element={<RequireManagement capability="canReadRetention" />}>
              <Route path={adminNavigation.retention.to} element={<RetentionPoliciesPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de la scolarité" />}>
              <RequireManagement capability="canReadStudents" />
            </Suspense>}>
              <Route path={managementNavigation.students.to} element={<StudentsPage />} />
              <Route path="/etudiants/:id" element={<StudentDetailPage />} />
              <Route path={managementNavigation.academicHistory.to} element={<AcademicHistoryPage />} />
              <Route path={managementNavigation.academicYears.to} element={<AcademicYearsPage />} />
              <Route path="/annees-universitaires/:id" element={<AcademicYearDetailPage />} />
              <Route path="/annees-universitaires/:id/calendrier" element={<AcademicCalendarPage />} />
              <Route path={managementNavigation.faculties.to} element={<FacultiesPage />} />
              <Route path={managementNavigation.programs.to} element={<ProgramsPage />} />
              <Route path="/formations/:id" element={<ProgramDetailPage />} />
              <Route path="/formations/:id/niveaux" element={<ProgramLevelsPage />} />
              <Route path={managementNavigation.classes.to} element={<ClassesPage />} />
              <Route path="/classes/:id" element={<ClassDetailPage />} />
              <Route path="/classes/:id/vagues" element={<ClassWavesPage />} />
              <Route path="/classes/:id/vagues/:waveId/groupes" element={<WaveGroupsPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de l’inscription annuelle" />}>
              <RequireManagement capability="canManageEnrollments" />
            </Suspense>}>
              <Route path={managementNavigation.annualEnrollment.to} element={<AnnualEnrollmentPage />} />
              <Route path="/etudiants/nouveau" element={<StudentCreatePage />} />
              <Route path="/etudiants/:id/modifier" element={<StudentEditPage />} />
              <Route path={managementNavigation.importStudents.to} element={<StudentImportPage />} />
            </Route>
            <Route element={<RequireManagement capability="canEditAcademicYears" />}>
              <Route path="/annees-universitaires/nouveau" element={<AcademicYearCreatePage />} />
              <Route path="/annees-universitaires/:id/modifier" element={<AcademicYearEditPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de la classe" />}>
              <RequireManagement capability="canEditAcademicStructure" />
            </Suspense>}>
              <Route path="/classes/nouvelle" element={<ClassCreatePage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de la pédagogie" />}>
              <RequireManagement capability="canReadTeachers" />
            </Suspense>}>
              <Route path={managementNavigation.teachers.to} element={<TeachersPage />} />
              <Route path="/enseignants/:id" element={<TeacherDetailPage />} />
              <Route path="/enseignants/:id/affectations" element={<TeacherAssignmentsPage />} />
              <Route path={managementNavigation.subjects.to} element={<SubjectsPage />} />
              <Route path="/matieres/:id" element={<SubjectDetailPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du référentiel" />}>
              <RequireManagement capability="canManageSubjects" />
            </Suspense>}>
              <Route path="/matieres/nouveau" element={<SubjectCreatePage />} />
              <Route path="/matieres/:id/modifier" element={<SubjectEditPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement des programmes" />}>
              <RequireManagement capability="canReadCurricula" />
            </Suspense>}>
              <Route path={managementNavigation.units.to} element={<UnitsPage />} />
              <Route path="/ues/:id" element={<UnitDetailPage />} />
              <Route path={managementNavigation.curricula.to} element={<CurriculaPage />} />
              <Route path="/programmes/:id" element={<CurriculumDetailPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du formulaire" />}>
              <RequireManagement capability="canEditCurricula" />
            </Suspense>}>
              <Route path="/ues/nouvelle" element={<UnitCreatePage />} />
              <Route path="/ues/:id/modifier" element={<UnitEditPage />} />
              <Route path="/programmes/nouveau" element={<CurriculumCreatePage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du dossier" />}>
              <RequireManagement capability="canEditTeachers" />
            </Suspense>}>
              <Route path="/enseignants/nouveau" element={<TeacherCreatePage />} />
              <Route path="/enseignants/:id/modifier" element={<TeacherEditPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de l’affectation" />}>
              <RequireManagement capability="canAssignTeachers" />
            </Suspense>}>
              <Route path="/enseignants/:id/affectations/nouvelle" element={<TeacherAssignmentCreatePage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement des enseignements" />}>
              <RequireManagement capability="canReadOffers" />
            </Suspense>}>
              <Route path={managementNavigation.offers.to} element={<OffersPage />} />
              <Route path="/enseignements/:id" element={<OfferDetailPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du formulaire d’enseignement" />}>
              <RequireManagement capability="canEditOffers" />
            </Suspense>}>
              <Route path="/enseignements/nouveau" element={<OfferCreatePage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du planning" />}>
              <RequireManagement capability="canReadSchedule" />
            </Suspense>}>
              <Route path={managementNavigation.schedule.to} element={<SchedulePage />} />
              <Route path="/emploi-du-temps/conflits" element={<ScheduleIssuesPage />} />
              <Route path="/emploi-du-temps/versions" element={<ScheduleVersionsPage />} />
              <Route path="/emploi-du-temps/occurrences" element={<OccurrencesPage />} />
              <Route path="/salles" element={<RoomsPage />} />
              <Route path="/salles/:id" element={<RoomDetailPage />} />
              <Route path="/creneaux" element={<SlotsPage />} />
              <Route path="/disponibilites" element={<AvailabilityPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de la séance" />}>
              <RequireManagement capability="canEditSchedule" />
            </Suspense>}>
              <Route path="/emploi-du-temps/nouveau" element={<SessionCreatePage />} />
              <Route path="/emploi-du-temps/occurrences/:id" element={<OccurrenceEditPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement des présences" />}>
              <RequireManagement capability="canReadAttendance" />
            </Suspense>}>
              <Route path={managementNavigation.attendance.to} element={<AttendancePage />} />
              <Route path="/presences/seances/:id" element={<AttendanceSheetPage />} />
              <Route path="/presences/justificatifs" element={<AbsenceProofsPage />} />
              <Route path="/presences/statistiques" element={<AttendanceStatisticsPage />} />
              <Route path="/presences/alertes" element={<AttendanceAlertsPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement des évaluations" />}>
              <RequireManagement capability="canReadEvaluations" />
            </Suspense>}>
              <Route path={managementNavigation.evaluations.to} element={<EvaluationsPage />} />
              <Route path="/evaluations/:id" element={<EvaluationDetailPage />} />
              <Route path="/evaluations/:id/notes" element={<EvaluationGradesPage />} />
              <Route path="/notes" element={<GradesPage />} />
              <Route path="/notes/publiees" element={<PublishedGradesPage />} />
              <Route path={managementNavigation.results.to} element={<ResultsPage />} />
              <Route path={managementNavigation.juries.to} element={<JuriesPage />} />
              <Route path="/jurys/:id" element={<JuryDetailPage />} />
              <Route path={managementNavigation.reports.to} element={<ReportsPage />} />
              <Route path="/bulletins/:id" element={<ReportDetailPage />} />
              <Route path="/bulletins/releves/:studentId" element={<TranscriptPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de l’évaluation" />}>
              <RequireManagement capability="canEditEvaluations" />
            </Suspense>}>
              <Route path="/evaluations/nouvelle" element={<EvaluationCreatePage />} />
              <Route path="/evaluations/:id/modifier" element={<EvaluationEditPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement des examens" />}><RequireManagement capability="canReadExams" /></Suspense>}>
              <Route path={managementNavigation.exams.to} element={<ExamsPage />} />
              <Route path="/examens/sessions" element={<ExamSessionsPage />} />
              <Route path="/examens/sessions/:id" element={<ExamSessionDetailPage />} />
              <Route path="/examens/:id" element={<ExamDetailPage />} />
              <Route path="/examens/epreuves/:id" element={<ExamPaperPage />} />
              <Route path="/examens/epreuves/:id/emargement" element={<ExamRollPage />} />
              <Route path="/examens/epreuves/:id/convocations/:noticeId" element={<ExamNoticePage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du dossier financier" />}><RequireManagement capability="canReadFinance" /></Suspense>}>
              <Route path={managementNavigation.finance.to} element={<FinancePage />} />
              <Route path={managementNavigation.feeTypes.to} element={<FeeTypesPage />} />
              <Route path={managementNavigation.tariffs.to} element={<TariffsPage />} />
              <Route path={managementNavigation.charges.to} element={<ChargesPage />} />
              <Route path="/finance/charges/:id" element={<ChargeDetailPage />} />
              <Route path={managementNavigation.installments.to} element={<SchedulesPage />} />
              <Route path="/finance/echeanciers/:id" element={<ScheduleDetailPage />} />
              <Route path={managementNavigation.overdue.to} element={<OverdueChargesPage />} />
              <Route path={managementNavigation.invoices.to} element={<InvoicesPage />} />
              <Route path="/finance/factures/:id" element={<InvoiceDetailPage />} />
              <Route path={managementNavigation.payments.to} element={<PaymentsPage />} />
              <Route path="/finance/paiements/:id" element={<PaymentDetailPage />} />
              <Route path={managementNavigation.receipts.to} element={<ReceiptsPage />} />
              <Route path="/finance/recus/:id" element={<ReceiptDetailPage />} />
              <Route path={managementNavigation.refunds.to} element={<RefundsPage />} />
              <Route path={managementNavigation.discounts.to} element={<DiscountsPage />} />
              <Route path={managementNavigation.penalties.to} element={<PenaltiesPage />} />
              <Route path={managementNavigation.cash.to} element={<CashSessionsPage />} />
              <Route path="/finance/caisse/:id" element={<CashSessionDetailPage />} />
              <Route path={managementNavigation.financeReports.to} element={<FinanceReportsPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du paiement" />}><RequireManagement capability="canRecordPayments" /></Suspense>}>
              <Route path="/finance/paiements/nouveau" element={<PaymentCreatePage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement des documents" />}><RequireManagement capability="canReadDocuments" /></Suspense>}>
              <Route path={managementNavigation.documents.to} element={<DocumentsPage />} />
              <Route path={managementNavigation.documentReview.to} element={<DocumentReviewPage />} />
              <Route path={managementNavigation.documentTypes.to} element={<DocumentTypesPage />} />
              <Route path={managementNavigation.documentTemplates.to} element={<DocumentTemplatesPage />} />
              <Route path="/documents/:id" element={<DocumentDetailPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement du dépôt" />}><RequireManagement capability="canDepositDocuments" /></Suspense>}>
              <Route path={managementNavigation.documentDeposit.to} element={<DocumentDepositPage />} />
            </Route>
            <Route element={<Suspense fallback={<Skeleton label="Chargement de la génération" />}><RequireManagement capability="canGenerateDocuments" /></Suspense>}>
              <Route path={managementNavigation.documentGeneration.to} element={<DocumentGenerationPage />} />
            </Route>
            <Route path="/profil" element={<ProfilePage />} />
            <Route path="/profil/sessions" element={<PersonalSessionsPage />} />
            <Route path="/403" element={<ForbiddenPage />} />

            <Route element={<RequireManagement />}>
              <Route path="/utilisateurs/nouveau" element={<AccountCreatePage />} />
              <Route path="/utilisateurs/:id/modifier" element={<AccountEditPage />} />
              <Route path={managementNavigation.announcements.to} element={<AnnouncementsPage />} />
              <Route path={managementNavigation.components.to} element={<ComponentCatalogPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AdminSessionProvider>
    </ThemeProvider>
  );
}
