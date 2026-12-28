import { Link, useParams } from "react-router-dom";
import { Alert, Card, EmptyState } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import { today } from "@university/mocks/portals/portalWeek";
import { teacherAttendance, teacherRights } from "@university/mocks/portals/teacherPortal";
import { AttendanceSheetView } from "../../../shared/attendance/AttendanceSheetView";
import { usePortalSession } from "../../../shared/session/PortalSession";
import { teacherCalls } from "../teacherCalls";
import { useTeacher } from "../useTeacher";

export function AttendanceSheetPage() {
  const { id = "" } = useParams();
  const teacher = useTeacher();
  const accountId = usePortalSession().accountId ?? "";
  const call = teacherCalls(teacher.id).find(({ occurrence }) => occurrence.id === id);
  if (!call) return <Card><EmptyState title="Séance introuvable" action={<Link to="/presences">Voir mes séances</Link>} /></Card>;

  const accounts = mockAccounts.list();
  const allowed = teacherRights(accountId).attendance;
  const early = !call.sheet && call.occurrence.date > today();
  const roles = [...accounts.find((account) => account.id === accountId)?.roles ?? []];
  return <AttendanceSheetView key={id} id={id} accounts={accounts} operations={teacherAttendance(teacher.id, accountId)}
    access={{ actor: { id: accountId, roles }, canRecord: allowed && !early, canCancel: false, canValidate: false, canCorrect: false, canReadProofs: false }}
    navigation={!allowed ? <Alert>Votre rôle ne permet pas de faire l’appel. La feuille est en consultation.</Alert>
      : early && call.maintained && <Alert>L’appel s’ouvre le jour de la séance, le {academicDate(call.occurrence.date)}.</Alert>} />;
}
