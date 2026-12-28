import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select } from "@university/ui";
import { academicDate, enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { addDays, dayOfWeek, isDay, monday, planStatuses, weekdays } from "@university/mocks/scheduling/scheduleModels";
import { ScheduleLinks, ScheduleYearSelect, useScheduleYear } from "../features/scheduling/ScheduleNavigation";
import { useAdmin } from "../layouts/AdminLayout";

export function SchedulePage() {
  const scope = useScheduleYear();
  const { year } = scope;
  const { state } = useLocation();
  const { canEditSchedule, canReadOffers, canReadAttendance } = useAdmin();
  const [params, setParams] = useSearchParams();
  const data = mockSchedule.list();
  const plan = schedulePlan(data, year.id);
  const selectedVersion = plan.versions.find(({ number }) => String(number) === params.get("version"));
  const entries = selectedVersion?.occurrences ?? plan.occurrences;
  const published = new Set(plan.versions[0]?.occurrences.filter(({ status }) => status !== "cancelled").map(({ id }) => id));
  const room = params.get("salle") ?? "";
  const teacher = params.get("enseignant") ?? "";
  const course = params.get("enseignement") ?? "";
  const cohort = params.get("classe") ?? "";
  const requestedDate = params.get("date") ?? "";
  const date = isDay(requestedDate) ? requestedDate : year.start;
  const first = monday(date);
  const days = Array.from({ length: 7 }, (_, index) => addDays(first, index));
  const week = entries.filter((entry) => days.includes(entry.date) && (!room || entry.roomId === room)
    && (!teacher || entry.teacherId === teacher) && (!course || entry.offerId === course)
    && (!cohort || entry.targets.some(({ cohortId }) => cohortId === cohort)))
    .sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  const query = "?annee=" + encodeURIComponent(year.id);
  const editable = canEditSchedule && !selectedVersion && plan.status === "draft" && enrollmentYears().includes(year.id);
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Emploi du temps" }]} />
    <PageHeader title="Emploi du temps" description="Consultez l’agenda hebdomadaire et préparez les prochaines séances."
      context={<Badge variant={selectedVersion || plan.status === "published" ? "success" : "default"}>
        {selectedVersion ? "Version publiée V" + selectedVersion.number : planStatuses[plan.status]}
      </Badge>}
      action={editable && <Link className="ui-button ui-button--primary" to={"/emploi-du-temps/nouveau" + query +
        (course ? "&enseignement=" + encodeURIComponent(course) : "")}>Nouvelle séance</Link>} />
    <ScheduleLinks yearId={year.id} />
    {typeof state?.message === "string" && <Alert tone="success">{state.message}</Alert>}
    <Panel title="Filtres de l’agenda">
      <div className="admin-settings-fields">
        <ScheduleYearSelect {...scope} />
        <Input label="Date dans la semaine" type="date" value={date} onChange={(event) => filter("date", event.target.value)} />
        <Select label="Version du planning" value={selectedVersion?.number ?? ""} onChange={(event) => filter("version", event.target.value)}>
          <option value="">Version de travail</option>
          {plan.versions.map(({ number }) => <option key={number} value={number}>Version publiée V{number}</option>)}
        </Select>
        <Select label="Salle" value={room} onChange={(event) => filter("salle", event.target.value)}>
          <option value="">Toutes les salles</option>
          {data.rooms.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select label="Enseignant" value={teacher} onChange={(event) => filter("enseignant", event.target.value)}>
          <option value="">Tous les enseignants</option>
          {[...new Map(entries.map(({ teacherId, teacherName }) => [teacherId, teacherName]))].map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </Select>
      </div>
      {(cohort || course) && <Button variant="ghost" onClick={() => {
        const next = new URLSearchParams(params);
        next.delete("classe"); next.delete("enseignement"); setParams(next, { replace: true });
      }}>Afficher tous les enseignements et classes</Button>}
    </Panel>
    <div className="ui-panel-header">
      <h2>Semaine du {academicDate(first)} au {academicDate(days[6])}</h2>
      <div className="ui-inline">
        <Button size="sm" variant="outline" onClick={() => filter("date", addDays(first, -7))}>Semaine précédente</Button>
        <Button size="sm" variant="outline" onClick={() => filter("date", addDays(first, 7))}>Semaine suivante</Button>
      </div>
    </div>
    {week.length ? <div className="admin-schedule-days">{days.map((day) => {
      const rows = week.filter((entry) => entry.date === day);
      return <Panel key={day} title={weekdays[dayOfWeek(day)] + " " + day.slice(-2)}>
        {rows.length ? rows.map((entry) => <article className="admin-schedule-entry" key={entry.id}>
          <small>{entry.start}–{entry.end} · {entry.roomLabel}</small>
          <strong>{canReadOffers ? <Link to={"/enseignements/" + entry.offerId}>{entry.subject}</Link> : entry.subject}</strong>
          <p>{entry.activity} · {entry.teacherName}</p>
          <small>{entry.targets.map(({ label }) => label).join(", ")}</small>
          {entry.status !== "scheduled" && <Badge variant={entry.status === "cancelled" ? "danger" : "warning"}>
            {entry.status === "cancelled" ? "Annulée" : "Reportée"}
          </Badge>}
          {editable && entry.status !== "cancelled" && <Link to={"/emploi-du-temps/occurrences/" + entry.id + query}>Modifier la séance</Link>}
          {canReadAttendance && published.has(entry.id) && <Link to={"/presences/seances/" + entry.id}>Feuille d’appel</Link>}
        </article>) : <p className="ui-muted">Aucune séance</p>}
      </Panel>;
    })}</div> : <EmptyState title="Aucune séance pour cette semaine" description="Choisissez une autre semaine ou ajustez les filtres." />}
  </div>;
}
