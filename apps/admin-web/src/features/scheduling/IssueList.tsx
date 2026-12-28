import { Badge, EmptyState } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import type { Occurrence, ScheduleIssue } from "@university/mocks/scheduling/scheduleModels";

export function IssueList({ issues, entries }: { issues: ScheduleIssue[]; entries: Occurrence[] }) {
  return issues.length ? <ul className="admin-structure-list">{issues.map(({ severity, message, occurrenceId }, index) => {
    const entry = entries.find(({ id }) => id === occurrenceId);
    return <li key={occurrenceId + index}>
      <Badge variant={severity === "error" ? "danger" : "warning"}>{severity === "error" ? "Bloquant" : "Avertissement"}</Badge>
      <div className="ui-item-copy"><strong>{message}</strong>
        {entry && <small>{academicDate(entry.date)} · {entry.start}–{entry.end}</small>}</div>
    </li>;
  })}</ul> : <EmptyState title="Aucun conflit détecté" />;
}
