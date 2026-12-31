import type { CSSProperties, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Button, EmptyState } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { addDays, dayOfWeek, monday, weekdays, type Occurrence } from "@university/mocks/scheduling/scheduleModels";
import { useNow } from "../home/useNow";
import { dayLanes } from "./dayLanes";

const hours = (clock: string) => Number(clock.slice(0, 2)) + Number(clock.slice(3)) / 60;
const position = (values: Record<string, number>) => values as CSSProperties;

/** Grille horaire sur grand écran, journées à la suite sur téléphone. */
export function WeekAgenda({ first, entries, onWeekChange, subjectLink, actions, emptyHint }: {
  first: string;
  entries: readonly Occurrence[];
  onWeekChange: (first: string) => void;
  subjectLink?: (entry: Occurrence) => string | undefined;
  actions?: (entry: Occurrence) => ReactNode;
  emptyHint?: string;
}) {
  const { day: today, clock } = useNow();
  const last = addDays(first, 6);
  const week = entries.filter(({ date }) => date >= first && date <= last)
    .sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  const days = Array.from({ length: 7 }, (_, index) => addDays(first, index))
    .filter((day) => dayOfWeek(day) !== 0 || week.some(({ date }) => date === day))
    .map((day) => ({ day, lanes: dayLanes(week.filter(({ date }) => date === day)) }));
  const opening = Math.floor(Math.min(8, ...week.map(({ start }) => hours(start))));
  const closing = Math.ceil(Math.max(18, ...week.map(({ end }) => hours(end))));
  const now = hours(clock);
  const thisWeek = monday(today);
  return <>
    <div className="week-heading">
      <h2>Semaine du {academicDate(first)} au {academicDate(last)}</h2>
      <div className="ui-inline">
        {first !== thisWeek && <Button size="sm" variant="outline" onClick={() => onWeekChange(thisWeek)}>Cette semaine</Button>}
        <Button size="sm" variant="outline" aria-label="Semaine précédente" onClick={() => onWeekChange(addDays(first, -7))}><ChevronLeft size={18} aria-hidden="true" /></Button>
        <Button size="sm" variant="outline" aria-label="Semaine suivante" onClick={() => onWeekChange(addDays(first, 7))}><ChevronRight size={18} aria-hidden="true" /></Button>
      </div>
    </div>
    {week.length ? <div className="week-scroll" tabIndex={0} role="group" aria-label="Agenda de la semaine">
      <div className="week" style={{ ...position({ "--hours": closing - opening }),
        gridTemplateColumns: ["3rem", ...days.map(({ lanes }) => "minmax(" + 7 * Math.max(1, ...lanes.map((item) => item.lanes)) + "rem, 1fr)")].join(" ") }}>
        <div className="week-hours" aria-hidden="true">{Array.from({ length: closing - opening }, (_, index) =>
          <span key={index} style={position({ "--from": index })}>{String(opening + index).padStart(2, "0")}:00</span>)}</div>
        {days.map(({ day, lanes }) => <section key={day} className="week-day" data-today={day === today || undefined} data-empty={!lanes.length || undefined}
          aria-label={weekdays[dayOfWeek(day)] + " " + Number(day.slice(-2)) + (day === today ? ", aujourd’hui" : "")}>
          <h3>{weekdays[dayOfWeek(day)]} <span>{Number(day.slice(-2))}</span></h3>
          <div>
            {lanes.map(({ entry, lane, lanes: total }) => {
              const link = subjectLink?.(entry);
              return <article key={entry.id} className="week-entry" tabIndex={0} data-status={entry.status}
                data-current={(day === today && entry.start <= clock && entry.end > clock && entry.status !== "cancelled") || undefined}
                style={position({ "--from": hours(entry.start) - opening, "--span": hours(entry.end) - hours(entry.start), "--lane": lane, "--lanes": total })}>
                <small>{entry.start}–{entry.end}</small>
                <strong>{link ? <Link to={link}>{entry.subject}</Link> : entry.subject}</strong>
                {entry.status !== "scheduled" && <Badge variant={entry.status === "cancelled" ? "danger" : "warning"}>
                  {entry.status === "cancelled" ? "Annulée" : "Reportée"}
                </Badge>}
                <small>{entry.roomLabel}</small>
                {actions?.(entry)}
                <small>{[entry.activity, entry.teacherName, ...entry.targets.map(({ label }) => label)].join(" · ")}</small>
              </article>;
            })}
            {day === today && now >= opening && now <= closing && <span className="week-now" style={position({ "--from": now - opening })}>
              <span className="ui-visually-hidden">Il est {clock}</span></span>}
          </div>
        </section>)}
      </div>
    </div> : <EmptyState title="Aucune séance pour cette semaine" description={emptyHint ?? "Choisissez une autre semaine."} />}
  </>;
}
