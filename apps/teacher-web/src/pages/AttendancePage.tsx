import { Link } from "react-router-dom";
import { Badge, DataTable, EmptyState, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { sheetStatuses } from "@university/mocks/attendance/attendanceModels";
import { today } from "@university/mocks/portals/portalWeek";
import { PortalPage } from "../../../shared/PortalPage";
import { teacherCalls, type TeacherCall } from "../teacherCalls";
import { useTeacher } from "../useTeacher";

const moment = ({ occurrence }: TeacherCall) => occurrence.date + occurrence.start;

const columns: Column<TeacherCall>[] = [
  { id: "course", label: "Séance", render: ({ occurrence }) => <div className="ui-item-copy teacher-list-cell">
    <Link to={"/presences/seances/" + occurrence.id}>{occurrence.subject}</Link><small>{occurrence.activity}</small></div> },
  { id: "public", label: "Public", render: ({ occurrence }) => occurrence.targets.map(({ label }) => label).join(", ") },
  { id: "hour", label: "Horaire et salle", compare: (a, b) => moment(a).localeCompare(moment(b)), render: ({ occurrence }) =>
    <div className="ui-item-copy teacher-list-cell"><strong>{academicDate(occurrence.date)}</strong>
      <small>{occurrence.start}–{occurrence.end} · {occurrence.roomLabel}</small></div> },
  { id: "marks", label: "Avancement", render: ({ sheet }) => sheet
    ? sheet.rows.filter(({ status }) => status !== "pending").length + " / " + sheet.rows.length : "—" },
  { id: "status", label: "Statut de l’appel", render: ({ status, maintained }) => <div className="ui-inline">
    <Badge variant={status === "validated" ? "success" : "default"}>{sheetStatuses[status]}</Badge>
    {!maintained && status !== "cancelled" && <Badge variant="danger">Séance annulée</Badge>}
  </div> },
];

export function AttendancePage() {
  const calls = teacherCalls(useTeacher().id);
  const day = today();
  // Les séances du jour et les plus récentes d’abord, puis celles à venir.
  const rows = [...calls.filter(({ occurrence }) => occurrence.date <= day).reverse(),
    ...calls.filter(({ occurrence }) => occurrence.date > day)];
  return <PortalPage title="Présences">
    <Panel title="Mes séances">
      {rows.length ? <DataTable caption="Mes séances" rows={rows} columns={columns} rowKey={({ occurrence }) => occurrence.id} />
        : <EmptyState title="Aucune séance publiée" description="Vos séances apparaîtront ici dès la publication du planning." />}
    </Panel>
  </PortalPage>;
}
