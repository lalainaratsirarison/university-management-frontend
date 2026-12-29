import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Alert, Badge, FilterBar, Input, PageHeader, Select } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { isDay, addDays, monday, planStatuses } from "@university/mocks/scheduling/scheduleModels";
import { ScheduleLinks, ScheduleYearSelect, useScheduleYear } from "../features/scheduling/ScheduleNavigation";
import { useAdmin } from "../layouts/AdminLayout";
import { WeekAgenda } from "../../../shared/scheduling/WeekAgenda";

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
  const visible = entries.filter((entry) => (!room || entry.roomId === room)
    && (!teacher || entry.teacherId === teacher) && (!course || entry.offerId === course)
    && (!cohort || entry.targets.some(({ cohortId }) => cohortId === cohort)));
  const inWeek = visible.filter(({ date: day }) => day >= first && day <= addDays(first, 6)).length;
  const query = "?annee=" + encodeURIComponent(year.id);
  const editable = canEditSchedule && !selectedVersion && plan.status === "draft" && enrollmentYears().includes(year.id);
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return <div className="ui-list-page">
    <PageHeader title="Emploi du temps"
      context={<Badge variant={selectedVersion || plan.status === "published" ? "success" : "default"}>
        {selectedVersion ? "Version publiée V" + selectedVersion.number : planStatuses[plan.status]}
      </Badge>}
      action={editable && <Link className="ui-button ui-button--primary" to={"/emploi-du-temps/nouveau" + query +
        (course ? "&enseignement=" + encodeURIComponent(course) : "")}>Nouvelle séance</Link>} />
    <ScheduleLinks yearId={year.id} />
    {typeof state?.message === "string" && <Alert tone="success">{state.message}</Alert>}
    <FilterBar result={inWeek + (inWeek > 1 ? " séances" : " séance") + " cette semaine"} onReset={room || teacher || course || cohort ? () => {
      const next = new URLSearchParams(params);
      for (const key of ["salle", "enseignant", "enseignement", "classe"]) next.delete(key);
      setParams(next, { replace: true });
    } : undefined}>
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
    </FilterBar>
    <WeekAgenda first={first} entries={visible} onWeekChange={(date) => filter("date", date)}
      emptyHint="Choisissez une autre semaine ou ajustez les filtres."
      subjectLink={canReadOffers ? (entry) => "/enseignements/" + entry.offerId : undefined}
      actions={(entry) => <>
        {editable && entry.status !== "cancelled" && <Link to={"/emploi-du-temps/occurrences/" + entry.id + query}>Modifier la séance</Link>}
        {canReadAttendance && published.has(entry.id) && <Link to={"/presences/seances/" + entry.id}>Feuille d’appel</Link>}
      </>} />
  </div>;
}
