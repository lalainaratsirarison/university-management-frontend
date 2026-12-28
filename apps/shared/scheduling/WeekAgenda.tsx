import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, EmptyState, Panel } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { addDays, dayOfWeek, weekdays, type Occurrence } from "@university/mocks/scheduling/scheduleModels";

export function WeekAgenda({ first, entries, onWeekChange, subjectLink, actions, emptyHint }: {
  first: string;
  entries: readonly Occurrence[];
  onWeekChange: (first: string) => void;
  subjectLink?: (entry: Occurrence) => string | undefined;
  actions?: (entry: Occurrence) => ReactNode;
  emptyHint?: string;
}) {
  const days = Array.from({ length: 7 }, (_, index) => addDays(first, index));
  const week = entries.filter(({ date }) => days.includes(date))
    .sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  return <>
    <div className="ui-panel-header">
      <h2>Semaine du {academicDate(first)} au {academicDate(days[6])}</h2>
      <div className="ui-inline">
        <Button size="sm" variant="outline" onClick={() => onWeekChange(addDays(first, -7))}>Semaine précédente</Button>
        <Button size="sm" variant="outline" onClick={() => onWeekChange(addDays(first, 7))}>Semaine suivante</Button>
      </div>
    </div>
    {week.length ? <div className="admin-schedule-days">{days.map((day) => {
      const rows = week.filter((entry) => entry.date === day);
      return <Panel key={day} title={weekdays[dayOfWeek(day)] + " " + day.slice(-2)}>
        {rows.length ? rows.map((entry) => {
          const link = subjectLink?.(entry);
          return <article className="admin-schedule-entry" key={entry.id}>
            <small>{entry.start}–{entry.end} · {entry.roomLabel}</small>
            <strong>{link ? <Link to={link}>{entry.subject}</Link> : entry.subject}</strong>
            <p>{entry.activity} · {entry.teacherName}</p>
            <small>{entry.targets.map(({ label }) => label).join(", ")}</small>
            {entry.status !== "scheduled" && <Badge variant={entry.status === "cancelled" ? "danger" : "warning"}>
              {entry.status === "cancelled" ? "Annulée" : "Reportée"}
            </Badge>}
            {actions?.(entry)}
          </article>;
        }) : <p className="ui-muted">Aucune séance</p>}
      </Panel>;
    })}</div> : <EmptyState title="Aucune séance pour cette semaine" description={emptyHint ?? "Choisissez une autre semaine."} />}
  </>;
}
