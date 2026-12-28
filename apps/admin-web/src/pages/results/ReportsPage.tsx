import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FileCheck2, FileText, Send } from "lucide-react";
import { Alert, Badge, Breadcrumb, Button, DataTable, Dialog, EmptyState, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { mockResults, publishedReports } from "@university/mocks/results/mockResults";
import { ResultsNavigation } from "../../features/results/ResultsNavigation";
import { reportStatuses, type ReportCard } from "@university/mocks/results/resultModels";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function ReportsPage() {
  const { profile, canValidateGrades } = useAdmin();
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState(mockResults.list);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const juryId = params.get("jury") ?? "";
  const jury = data.juries.find(({ id }) => id === juryId);
  const generated = data.reports.some((entry) => entry.juryId === juryId);
  const filtered = data.reports.filter((entry) => (!juryId || entry.juryId === juryId) && (!status || entry.status === status)
    && normalizeSearch(entry.result.name + " " + entry.result.studentId).includes(normalizeSearch(query)));
  const columns: Column<ReportCard>[] = [
    { id: "student", label: "Étudiant", render: ({ id, result }) => <div className="ui-item-copy"><Link to={"/bulletins/" + id}>{result.name}</Link><small>{result.studentId}</small></div> },
    { id: "semester", label: "Promotion et semestre", render: ({ scope }) => <div className="ui-item-copy">
      <strong>{scope.program} · {scope.cohort}</strong><small>{scope.year} · {scope.period}</small></div> },
    { id: "status", label: "Statut", render: ({ status: state, version }) => <Badge variant={state === "published" ? "success" : "default"}>{reportStatuses[state]} · V{version}</Badge> },
    { id: "transcript", label: "Relevé", render: ({ result }) => publishedReports(result.studentId).length > 0
      ? <Link to={"/bulletins/releves/" + result.studentId}>Relevé de notes</Link> : "—" },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Bulletins et relevés" }]} />
    <PageHeader title="Bulletins et relevés" description="Générez les bulletins de promotion, contrôlez les versions et consultez les relevés publiés."
      action={canValidateGrades && jury?.status === "published" && !generated && <Button onClick={() => { setError(""); setConfirm(true); }}>Générer les bulletins</Button>} />
    <ResultsNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="État des bulletins">
      <ConfigurationMetric label="Générés" value={String(filtered.filter((row) => row.status === "draft").length)} icon={FileText} tone="ink" />
      <ConfigurationMetric label="Validés" value={String(filtered.filter((row) => row.status === "validated").length)} icon={FileCheck2} />
      <ConfigurationMetric label="Publiés" value={String(filtered.filter((row) => row.status === "published").length)} icon={Send} />
    </section>
    <Panel title="Filtres de promotion">
      <div className="admin-settings-fields">
        <Select label="Délibération publiée" value={juryId} onChange={(event) => setParams(event.target.value ? { jury: event.target.value } : {}, { replace: true })}>
          <option value="">Toutes les promotions</option>
          {data.juries.filter(({ status: state }) => state === "published").map(({ id, scope, version }) =>
            <option key={id} value={id}>{scope.program} · {scope.cohort} · {scope.period} · {scope.year} · V{version}</option>)}
        </Select>
        <SearchInput label="Rechercher un étudiant" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(reportStatuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Select>
      </div>
    </Panel>
    <Panel title="Étudiants et relevés">
      {filtered.length ? <DataTable key={[juryId, query, status].join("|")} caption="Bulletins" rows={filtered} columns={columns} rowKey={({ id }) => id} /> :
        <EmptyState title="Aucun bulletin pour cette sélection" action={!juryId && <Link to="/jurys">Voir les jurys</Link>} />}
    </Panel>
    {confirm && jury && <Dialog title="Générer les bulletins" open onClose={() => setConfirm(false)}>
      <div className="ui-stack">
        <p>{jury.rows.length} bulletins seront générés à partir des décisions publiées V{jury.version} de {jury.scope.cohort}.</p>
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setConfirm(false)}>Annuler</Button>
          <Button onClick={() => {
            try {
              const reports = mockResults.generate(jury.id, profile.id);
              setData(mockResults.list());
              setMessage(reports.length + " bulletins générés.");
              setConfirm(false);
            } catch (failure) { setError((failure as Error).message); }
          }}>Confirmer</Button></div>
      </div>
    </Dialog>}
  </div>;
}
