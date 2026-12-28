import { Alert, Breadcrumb, PageHeader, Panel } from "@university/ui";
import { IssueList } from "../../features/scheduling/IssueList";
import { mockSchedule, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { scheduleIssues } from "@university/mocks/scheduling/scheduleConflicts";
import { ScheduleLinks, ScheduleYearSelect, useScheduleYear } from "../../features/scheduling/ScheduleNavigation";

export function ScheduleIssuesPage() {
  const scope = useScheduleYear();
  const { year } = scope;
  const data = mockSchedule.list();
  const plan = schedulePlan(data, year.id);
  const issues = scheduleIssues(plan.occurrences, data.rooms, data.closures, year.id);
  const errors = issues.filter(({ severity }) => severity === "error").length;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: "/emploi-du-temps" }, { label: "Conflits" }]} />
    <PageHeader title="Conflits de planning" description="Identifiez les chevauchements, les fermetures et les écarts aux préférences." />
    <ScheduleLinks yearId={year.id} />
    <Panel title="Contrôle du planning">
      <ScheduleYearSelect {...scope} />
      {!!issues.length && <Alert tone={errors ? "danger" : "info"}>{errors} conflit(s) bloquant(s) · {issues.length - errors} avertissement(s)</Alert>}
      <IssueList issues={issues} entries={plan.occurrences} />
    </Panel>
  </div>;
}
