import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Badge, Card, EmptyState, ListLayout, ListViews, PageHeader, countViews } from "@university/ui";
import { academicDate, mockAcademicYears, yearStatuses } from "@university/mocks/academic-years/mockAcademicYears";
import { useAdmin } from "../../layouts/AdminLayout";

export function AcademicYearsPage() {
  const { canEditAcademicYears } = useAdmin();
  const [filter, setFilter] = useState("");
  const years = mockAcademicYears.list().sort((a, b) => b.start.localeCompare(a.start));
  const active = years.find(({ status }) => status === "active");
  const visible = years.filter(({ status }) => !filter || status === filter);

  return <div className="ui-list-page">
    <PageHeader title="Années universitaires"
      action={canEditAcademicYears && <Link to="/annees-universitaires/nouveau" className="ui-button ui-button--primary">
        <Plus size={18} /> Nouvelle année
      </Link>} />
    {active && <Card className="ui-panel admin-year-current">
      <div className="ui-item-copy"><small>Année en cours</small><strong>{active.id}</strong><small>{academicDate(active.start)} au {academicDate(active.end)}</small></div>
      <Link className="ui-button ui-button--outline" to={active.id + "/calendrier"}>Ouvrir le calendrier</Link>
    </Card>}
    <ListViews label="Statut de l’année" value={filter} onChange={setFilter} views={countViews(years, yearStatuses, ({ status }) => status, "Toutes")} />
    <ListLayout>
      {visible.length ? <div className="ui-table-scroll"><table className="ui-table">
        <caption className="ui-visually-hidden">Années universitaires</caption>
        <thead><tr><th scope="col">Année</th><th scope="col">Début</th><th scope="col">Fin</th><th scope="col">Statut</th><th scope="col">Calendrier</th></tr></thead>
        <tbody>{visible.map((year) => <tr key={year.id}>
          <th scope="row"><Link to={year.id}>{year.id}</Link></th><td>{academicDate(year.start)}</td><td>{academicDate(year.end)}</td>
          <td><Badge variant={year.status === "active" ? "success" : year.status === "planned" ? "warning" : "default"}>{yearStatuses[year.status]}</Badge></td>
          <td><Link aria-label={"Calendrier " + year.id} to={year.id + "/calendrier"}>{year.entries.length + (year.entries.length > 1 ? " dates" : " date")}</Link></td>
        </tr>)}</tbody>
      </table></div> : <EmptyState title="Aucune année pour ce statut" />}
    </ListLayout>
  </div>;
}
