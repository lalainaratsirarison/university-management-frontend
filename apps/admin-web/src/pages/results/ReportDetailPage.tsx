import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, Dialog, EmptyState, PageHeader, Panel } from "@university/ui";
import { GenerateDocumentLink } from "../../features/documents/GenerateDocumentLink";
import { mockResults, publishedReports } from "@university/mocks/results/mockResults";
import { ReportPreview } from "../../features/results/ReportPreview";
import { reportStatuses, type ReportCard } from "@university/mocks/results/resultModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function ReportDetailPage() {
  const { id } = useParams();
  const report = mockResults.list().reports.find((entry) => entry.id === id);
  return report ? <ReportDetail initial={report} key={report.id} /> : <EmptyState title="Bulletin introuvable" action={<Link to="/bulletins">Voir les bulletins</Link>} />;
}

function ReportDetail({ initial }: { initial: ReportCard }) {
  const { profile, canValidateGrades, canPublishGrades } = useAdmin();
  const [report, setReport] = useState(initial);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const { result, scope } = report;
  const siblings = mockResults.list().reports.filter((entry) => entry.id !== report.id && entry.scope.id === scope.id && entry.result.studentId === result.studentId);
  const next = report.status === "draft" && canValidateGrades ? "validated" : report.status === "validated" && canPublishGrades ? "published" : null;
  const action = next === "validated" ? "Valider le bulletin" : "Publier le bulletin";
  return <div className="ui-dashboard admin-result-print-page">
    <Breadcrumb items={[{ label: "Bulletins", to: "/bulletins?jury=" + report.juryId }, { label: result.name }]} />
    <PageHeader title={"Bulletin de " + result.name} description={scope.period + " · " + scope.year + " · V" + report.version}
      action={<div className="ui-inline">
        {report.status !== "draft" && <Button variant="outline" onClick={() => window.print()}>Imprimer / PDF</Button>}
        {report.status === "published" && <GenerateDocumentLink kind="bulletin" sourceId={report.id} />}
        {next && <Button onClick={() => { setError(""); setConfirm(true); }}>{action}</Button>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <ReportPreview report={report} />
    <Panel title="Documents et versions">
      <div className="ui-inline">
        <Link to={"/jurys/" + report.juryId}>Délibération source</Link>
        {publishedReports(result.studentId).length > 0 && <Link to={"/bulletins/releves/" + result.studentId}>Relevé de notes</Link>}
        {siblings.map(({ id, version, status }) => <Link key={id} to={"/bulletins/" + id}>V{version} · {reportStatuses[status]}</Link>)}
      </div>
    </Panel>
    {confirm && next && <Dialog open title={action} onClose={() => setConfirm(false)}>
      <div className="ui-stack">
        <p>Cette action s’applique au bulletin V{report.version} de {result.name}.</p>
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setConfirm(false)}>Annuler</Button><Button onClick={() => {
          try {
            const changed = mockResults.changeReport(report.id, report.status, next, profile.id);
            setReport(changed);
            setMessage("Bulletin " + reportStatuses[changed.status].toLocaleLowerCase("fr") + ".");
            setConfirm(false);
          } catch (failure) { setError((failure as Error).message); }
        }}>Confirmer</Button></div>
      </div>
    </Dialog>}
  </div>;
}
