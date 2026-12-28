import { Link, useSearchParams } from "react-router-dom";
import { CalendarCheck, ClipboardList, Clock } from "lucide-react";
import { Badge, Breadcrumb, DataTable, EmptyState, Input, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { AttendanceLinks } from "../../features/attendance/AttendanceNavigation";
import { sheetStatuses, type PublishedOccurrence, type SheetStatus } from "@university/mocks/attendance/attendanceModels";
import { mockAttendance, publishedOccurrences } from "@university/mocks/attendance/mockAttendance";
import { normalizeSearch } from "@university/mocks/roles/models";

export function AttendancePage() {
  const [params, setParams] = useSearchParams();
  const { sheets } = mockAttendance.list();
  const published = publishedOccurrences();
  const byId = new Map(sheets.map((entry) => [entry.occurrence.id, entry]));
  const publishedIds = new Set(published.map(({ occurrence }) => occurrence.id));
  const rows: PublishedOccurrence[] = [...published.map((entry) => byId.get(entry.occurrence.id) ?? entry),
    ...sheets.filter(({ occurrence, examPaperId }) => !examPaperId && !publishedIds.has(occurrence.id))]
    .sort((a, b) => (b.occurrence.date + b.occurrence.start).localeCompare(a.occurrence.date + a.occurrence.start));
  const statusOf = (entry: PublishedOccurrence): SheetStatus => byId.get(entry.occurrence.id)?.status ??
    (entry.occurrence.status === "cancelled" ? "cancelled" : "planned");
  const query = params.get("q") ?? "";
  const date = params.get("date") ?? "";
  const status = params.get("statut") ?? "";
  const visible = rows.filter((entry) => {
    const { occurrence } = entry;
    return (!date || occurrence.date === date) && (!status || statusOf(entry) === status) &&
      normalizeSearch([occurrence.subject, occurrence.teacherName, ...occurrence.targets.map(({ label }) => label)].join(" ")).includes(normalizeSearch(query));
  });
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const columns: Column<PublishedOccurrence>[] = [
    { id: "course", label: "Séance", render: ({ occurrence }) => <div className="ui-item-copy">
      <Link className="admin-curriculum-link" to={"/presences/seances/" + occurrence.id}>{occurrence.subject}</Link><small>{occurrence.activity}</small></div> },
    { id: "public", label: "Classe / Groupe", render: ({ occurrence }) => occurrence.targets.map(({ label }) => label).join(", ") },
    { id: "teacher", label: "Enseignant", render: ({ occurrence }) => occurrence.teacherName },
    { id: "hour", label: "Horaire et salle", render: ({ occurrence }) => <div className="ui-item-copy"><strong>{academicDate(occurrence.date)}</strong>
      <small>{occurrence.start}–{occurrence.end} · {occurrence.roomLabel}</small></div> },
    { id: "marks", label: "Appel", render: ({ occurrence }) => {
      const sheet = byId.get(occurrence.id);
      return sheet ? sheet.rows.filter(({ status }) => status !== "pending").length + " / " + sheet.rows.length : "—";
    } },
    { id: "status", label: "Statut de l’appel", render: (entry) => <Badge variant={statusOf(entry) === "validated" ? "success" : "default"}>{sheetStatuses[statusOf(entry)]}</Badge> },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Présences" }]} />
    <PageHeader title="Suivi des présences" description="Ouvrez les feuilles d’appel depuis les séances publiées et retrouvez leurs validations." />
    <AttendanceLinks />
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs de présence">
      <ConfigurationMetric label="Séances affichées" value={String(visible.length)} icon={ClipboardList} tone="ink" />
      <ConfigurationMetric label="Appels ouverts" value={String(visible.filter((entry) => ["open", "inProgress"].includes(statusOf(entry))).length)} icon={Clock} />
      <ConfigurationMetric label="Appels validés" value={String(visible.filter((entry) => statusOf(entry) === "validated").length)} icon={CalendarCheck} />
    </section>
    <Panel title="Séances issues du planning">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher une séance" value={query} onChange={(event) => filter("q", event.target.value)} />
        <Input label="Date de la séance" type="date" value={date} onChange={(event) => filter("date", event.target.value)} />
        <Select label="Statut de l’appel" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(sheetStatuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
      </div>
      {visible.length ? <DataTable key={params.toString()} caption="Séances de présence" rows={visible} columns={columns} rowKey={({ occurrence }) => occurrence.id} />
        : <EmptyState title="Aucune séance pour cette sélection" />}
    </Panel>
  </div>;
}
