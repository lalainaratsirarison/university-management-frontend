import { Link } from "react-router-dom";
import { Badge, Breadcrumb, DataTable, EmptyState, PageHeader, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { ScheduleLinks, ScheduleYearSelect, useScheduleYear } from "../../features/scheduling/ScheduleNavigation";
import type { Occurrence } from "@university/mocks/scheduling/scheduleModels";

const columns: Column<Occurrence>[] = [
  { id: "subject", label: "Séance", render: (entry) => <div className="ui-item-copy"><strong>{entry.subject}</strong><small>{entry.activity}</small></div> },
  { id: "before", label: "Avant modification", render: ({ previous }) => previous ?
    academicDate(previous.date) + " · " + previous.start + "–" + previous.end + " · " + previous.roomLabel : "—" },
  { id: "after", label: "Nouvelle séance", render: (entry) => entry.status === "cancelled" ? "—" :
    academicDate(entry.date) + " · " + entry.start + "–" + entry.end + " · " + entry.roomLabel },
  { id: "reason", label: "Motif", render: ({ reason, status }) => <div className="ui-item-copy">
    <Badge variant={status === "cancelled" ? "danger" : "warning"}>{status === "cancelled" ? "Annulée" : "Reportée"}</Badge><small>{reason}</small>
  </div> },
];

export function OccurrencesPage() {
  const scope = useScheduleYear();
  const rows = schedulePlan(mockSchedule.list(), scope.year.id).occurrences.filter(({ status }) => status !== "scheduled");
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: "/emploi-du-temps" }, { label: "Occurrences" }]} />
    <PageHeader title="Occurrences modifiées" description="Consultez les reports et annulations, leurs motifs et le dernier créneau avant changement."
      action={<Link className="ui-button ui-button--outline" to={"/emploi-du-temps?annee=" + encodeURIComponent(scope.year.id)}>Voir les séances</Link>} />
    <ScheduleLinks yearId={scope.year.id} />
    <Panel title="Journal des modifications">
      <ScheduleYearSelect {...scope} />
      {rows.length ? <DataTable caption="Occurrences modifiées" columns={columns} rows={rows} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune séance reportée ou annulée" />}
    </Panel>
  </div>;
}
