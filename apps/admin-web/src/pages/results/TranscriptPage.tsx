import { Link, useParams } from "react-router-dom";
import { Breadcrumb, Button, EmptyState, PageHeader } from "@university/ui";
import { GenerateDocumentLink } from "../../features/documents/GenerateDocumentLink";
import { publishedReports } from "@university/mocks/results/mockResults";
import { ReportPreview } from "../../features/results/ReportPreview";

export function TranscriptPage() {
  const { studentId } = useParams();
  const reports = publishedReports(studentId ?? "");
  if (!reports.length) return <EmptyState title="Aucun résultat publié pour ce relevé" action={<Link to="/bulletins">Voir les bulletins</Link>} />;
  const name = reports.at(-1)!.result.name;
  return <div className="ui-dashboard admin-result-print-page">
    <Breadcrumb items={[{ label: "Bulletins et relevés", to: "/bulletins" }, { label: name }]} />
    <PageHeader title={"Relevé de notes de " + name} description={studentId}
      action={<div className="ui-inline"><Button variant="outline" onClick={() => window.print()}>Imprimer / PDF</Button>
        {studentId && <GenerateDocumentLink kind="transcript" sourceId={studentId} />}</div>} />
    <div className="admin-result-document admin-result-print-only"><h1>INEDIT Université · Relevé de notes de démonstration</h1><p>{name} · {studentId}</p></div>
    {reports.map((report) => <ReportPreview key={report.id} report={report} compact />)}
  </div>;
}
