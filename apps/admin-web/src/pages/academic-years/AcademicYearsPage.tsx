import { useState } from "react";
import { Link } from "react-router-dom";
import { Archive, CalendarDays, CalendarPlus, Plus } from "lucide-react";
import { Badge, Breadcrumb, Card, EmptyState, Metric, PageHeader, Panel, Select } from "@university/ui";
import { academicDate, mockAcademicYears, yearStatuses } from "@university/mocks/academic-years/mockAcademicYears";
import { useAdmin } from "../../layouts/AdminLayout";

export function AcademicYearsPage() {
  const { canEditAcademicYears } = useAdmin();
  const [filter, setFilter] = useState("");
  const years = mockAcademicYears.list().sort((a, b) => b.start.localeCompare(a.start));
  const active = years.find(({ status }) => status === "active");
  const planned = years.filter(({ status }) => status === "planned");
  const visible = years.filter(({ status }) => !filter || status === filter);

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Années universitaires" }]} />
    <PageHeader title="Années universitaires" description="Pilotez le cycle des années et ouvrez leur calendrier académique."
      action={canEditAcademicYears && <Link to="/annees-universitaires/nouveau" className="ui-button ui-button--primary">
        <Plus size={18} /> Nouvelle année
      </Link>} />
    <div className="admin-academic-summary">
      <Card tone="ink" className="ui-panel">
        <Metric label="Année en cours" value={active?.id ?? "Aucune"} icon={CalendarDays}
          note={active && academicDate(active.start) + " au " + academicDate(active.end)} />
        {active && <Link to={active.id + "/calendrier"}>Ouvrir le calendrier</Link>}
      </Card>
      <Card className="ui-panel"><Metric label="Années planifiées" value={String(planned.length)} icon={CalendarPlus} /></Card>
      <Card className="ui-panel"><Metric label="Archives et années clôturées" value={String(years.length - planned.length - Number(Boolean(active)))} icon={Archive} /></Card>
    </div>
    <Panel title="Historique des années">
      <Select label="Statut de l’année" value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="">Tous les statuts</option>
        {Object.entries(yearStatuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </Select>
      {visible.length ? <div className="ui-table-scroll"><table className="ui-table">
        <caption className="ui-visually-hidden">Années universitaires</caption>
        <thead><tr><th scope="col">Année</th><th scope="col">Début</th><th scope="col">Fin</th><th scope="col">Statut</th><th scope="col">Calendrier</th></tr></thead>
        <tbody>{visible.map((year) => <tr key={year.id}>
          <th scope="row"><Link to={year.id}>{year.id}</Link></th><td>{academicDate(year.start)}</td><td>{academicDate(year.end)}</td>
          <td><Badge variant={year.status === "active" ? "success" : year.status === "planned" ? "warning" : "default"}>{yearStatuses[year.status]}</Badge></td>
          <td><Link aria-label={"Calendrier " + year.id} to={year.id + "/calendrier"}>{year.entries.length} période(s) et événement(s)</Link></td>
        </tr>)}</tbody>
      </table></div> : <EmptyState title="Aucune année pour ce statut" />}
    </Panel>
  </div>;
}
