import { Link } from "react-router-dom";
import { Badge, DataTable, EmptyState, ListLayout, PageHeader, type Column } from "@university/ui";
import { mockResults } from "@university/mocks/results/mockResults";
import { ResultsNavigation } from "../../features/results/ResultsNavigation";
import { juryStatuses, type Jury } from "@university/mocks/results/resultModels";
import { studentDate } from "@university/mocks/students/models";

export function JuriesPage() {
  const rows = mockResults.list().juries;
  const columns: Column<Jury>[] = [
    { id: "scope", label: "Promotion", render: ({ id, scope }) => <div className="ui-item-copy">
      <Link to={"/jurys/" + id}>{scope.program} · {scope.cohort}</Link><small>{scope.year} · {scope.level} · {scope.period}</small></div> },
    { id: "version", label: "Version", render: ({ version }) => "V" + version },
    { id: "date", label: "Calcul", render: ({ calculatedAt }) => studentDate.format(new Date(calculatedAt)) },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "published" ? "success" : "default"}>{juryStatuses[status]}</Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Délibérations et jurys" />
    <ResultsNavigation />
    <ListLayout>
      {rows.length ? <DataTable rows={rows} columns={columns} rowKey={({ id }) => id} caption="Délibérations" /> :
        <EmptyState title="Aucune délibération préparée" action={<Link to="/resultats">Voir les promotions</Link>} />}
    </ListLayout>
  </div>;
}
