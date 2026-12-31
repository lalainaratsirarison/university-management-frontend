import { ChevronDown, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { accountName, type Account } from "@university/mocks/accounts/models";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import { sheetStatuses } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance, publishedOccurrences } from "@university/mocks/attendance/mockAttendance";
import { auditActions } from "@university/mocks/audit/models";
import { useAudit } from "@university/mocks/audit/useAudit";
import { adminTasks } from "@university/mocks/portals/adminHome";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { currentAcademicYear, enrollmentStatuses, type EnrollmentStatus } from "@university/mocks/students/models";
import { Alert, Avatar, Badge, Button, Card, PageHeader } from "@university/ui";
import { DayAgenda } from "../../../shared/home/DayAgenda";
import { HomeRows, HomeSection } from "../../../shared/home/HomeSection";
import { capitalized, dayLabel, useNow } from "../../../shared/home/useNow";
import { adminTaskRights } from "../features/home/adminTaskRights";
import { useAdmin } from "../layouts/AdminLayout";

function attempt<T>(read: () => T): { data: T } | { data?: undefined } {
  try { return { data: read() }; } catch { return {}; }
}

const relative = new Intl.RelativeTimeFormat("fr-FR", { numeric: "auto" });
function ago(at: string, now: Date) {
  const minutes = Math.min(0, Math.round((Date.parse(at) - now.getTime()) / 60_000));
  if (minutes > -60) return relative.format(minutes, "minute");
  return minutes > -1440 ? relative.format(Math.round(minutes / 60), "hour") : relative.format(Math.round(minutes / 1440), "day");
}

function todaySessions(day: string, withCalls: boolean) {
  const sheets = new Map(!withCalls ? [] : mockAttendance.list().sheets.map((sheet) => [sheet.occurrence.id, sheet.status]));
  return publishedOccurrences().filter(({ occurrence }) => occurrence.date === day)
    .sort((a, b) => a.occurrence.start.localeCompare(b.occurrence.start))
    .map(({ occurrence }) => ({ occurrence, status: sheets.get(occurrence.id) ?? "planned" as const }));
}

function Unreadable({ text, onRetry }: { text: string; onRetry: () => void }) {
  return <div className="ui-stack"><Alert tone="danger">{text}</Alert><div><Button variant="outline" onClick={onRetry}>Réessayer</Button></div></div>;
}

function RecentActivity({ accounts, now }: { accounts: readonly Account[]; now: Date }) {
  const { data } = useAudit();
  if (!data?.length) return null;
  const names = new Map(accounts.map((account) => [account.id, accountName(account)]));
  return <HomeSection title="Activité récente" action={<Link to="/audit">Journal</Link>}>
    <HomeRows rows={data.slice(0, 4).map((event) => {
      const name = event.actorId && names.get(event.actorId);
      return { id: event.id, title: auditActions[event.action].label, detail: [name || "Compte inconnu", ago(event.at, now)].join(", "),
        lead: name ? <Avatar name={name} /> : <TriangleAlert size={18} aria-hidden="true" /> };
    })} />
  </HomeSection>;
}

export function DashboardPage() {
  const admin = useAdmin();
  const { now, day, clock, refresh } = useNow();
  const rights = adminTaskRights(admin);
  const decides = rights.proofs || rights.enrollments || rights.validateGrades || rights.publishGrades || rights.documents || rights.payments;
  const tasks = attempt(() => adminTasks(rights, now)).data;
  const sessions = admin.canReadSchedule ? attempt(() => todaySessions(day, admin.canReadAttendance)) : undefined;
  const year = activeAcademicYear() ?? currentAcademicYear;
  const enrollments = admin.canReadStudents ? attempt(() => mockStudents.list()).data
    ?.flatMap((student) => student.enrollments.filter((entry) => entry.year === year)) : undefined;
  const total = tasks?.reduce((sum, { count }) => sum + count, 0) ?? 0;
  const title = !decides || !tasks ? "Vue du jour" : !total ? "Rien n’attend de décision"
    : total + (total > 1 ? " éléments attendent une décision" : " élément attend une décision");
  const creations = [
    admin.canManageEnrollments && ["/etudiants/nouveau", "Étudiant"], admin.canEditTeachers && ["/enseignants/nouveau", "Enseignant"],
    admin.canEditEvaluations && ["/evaluations/nouvelle", "Évaluation"], admin.canRecordPayments && ["/finance/paiements/nouveau", "Paiement"],
    admin.canManage && ["/utilisateurs/nouveau", "Compte utilisateur"],
  ].filter((entry) => entry !== false);

  return <div className="home">
    <PageHeader title={title} description={capitalized(dayLabel(day)) + ", année " + year}
      action={creations.length > 0 && <details className="ui-disclosure ui-action-menu home-create">
        <summary>Créer<ChevronDown size={16} aria-hidden="true" /></summary>
        <div>{creations.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
      </details>} />
    <div className="home-columns">
      <div>
        {decides && !tasks && <Unreadable text="Les éléments à traiter n’ont pas pu être lus." onRetry={refresh} />}
        {tasks && tasks.length > 0 && <HomeSection title="À traiter">
          <HomeRows rows={tasks.map(({ id, label, detail, count, to, late }) => ({
            id, title: label, detail, late, lead: <span className="home-count">{count}</span>,
            end: <>{late && <Badge variant="coral">En retard</Badge>}
              <Link className="ui-button ui-button--outline ui-button--sm" to={to} aria-label={"Ouvrir : " + label}>Ouvrir</Link></>,
          }))} />
        </HomeSection>}
        {sessions && <HomeSection title="Séances d’aujourd’hui" action={<Link to="/emploi-du-temps">Ouvrir l’agenda</Link>}>
          {!sessions.data ? <Unreadable text="Les séances n’ont pas pu être lues." onRetry={refresh} />
            : sessions.data.length ? <Card><DayAgenda clock={clock} sessions={sessions.data.map(({ occurrence, status }) => ({
              id: occurrence.id, title: occurrence.subject, detail: [occurrence.roomLabel, occurrence.teacherName].filter(Boolean).join(", "),
              date: occurrence.date, start: occurrence.start, end: occurrence.end, cancelled: occurrence.status === "cancelled",
              moved: occurrence.status === "moved",
              action: admin.canReadAttendance && occurrence.status !== "cancelled" && (status !== "planned" || occurrence.start <= clock) && <Badge variant={status === "closed" || status === "validated" ? "success" : "default"}>
                {status === "planned" ? "Appel à faire" : sheetStatuses[status]}</Badge>,
            }))} /></Card> : <p className="ui-muted">Aucune séance publiée pour aujourd’hui.</p>}
        </HomeSection>}
      </div>
      <div>
        {enrollments && <HomeSection title={"Inscriptions " + year} action={<Link to="/etudiants">Dossiers</Link>}>
          <HomeRows rows={(Object.keys(enrollmentStatuses) as EnrollmentStatus[]).map((status) => ({ status, count: enrollments.filter((entry) => entry.status === status).length }))
            .filter(({ count }) => count).map(({ status, count }) => ({ id: status, title: enrollmentStatuses[status].label,
              end: <Link to={"/etudiants?inscription=" + status} aria-label={count + " inscriptions, statut " + enrollmentStatuses[status].label}>{count}</Link> }))} />
        </HomeSection>}
        {admin.canReadAudit && <RecentActivity accounts={admin.accounts} now={now} />}
      </div>
    </div>
  </div>;
}
