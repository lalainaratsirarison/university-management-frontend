import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Alert, Badge, Button, countViews, DataTable, Dialog, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, Select, type Column } from "@university/ui";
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
  const filtered = data.reports.filter((entry) => (!juryId || entry.juryId === juryId)
    && normalizeSearch(entry.result.name + " " + entry.result.studentId).includes(normalizeSearch(query)));
  const visible = filtered.filter((entry) => !status || entry.status === status);
  const columns: Column<ReportCard>[] = [
    { id: "student", label: "Étudiant", render: ({ id, result }) => <div className="ui-item-copy"><Link to={"/bulletins/" + id}>{result.name}</Link><small>{result.studentId}</small></div> },
    { id: "semester", label: "Promotion et semestre", render: ({ scope }) => <div className="ui-item-copy">
      <strong>{scope.program} · {scope.cohort}</strong><small>{scope.year} · {scope.period}</small></div> },
    { id: "status", label: "Statut", render: ({ status: state, version }) => <Badge variant={state === "published" ? "success" : "default"}>{reportStatuses[state]} · V{version}</Badge> },
    { id: "transcript", label: "Relevé", render: ({ result }) => publishedReports(result.studentId).length > 0
      ? <Link to={"/bulletins/releves/" + result.studentId}>Relevé de notes</Link> : "—" },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Bulletins et relevés"
      action={canValidateGrades && jury?.status === "published" && !generated && <Button onClick={() => { setError(""); setConfirm(true); }}>Générer les bulletins</Button>} />
    <ResultsNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <ListViews label="Statut du bulletin" value={status} onChange={setStatus}
      views={countViews(filtered, reportStatuses, (entry) => entry.status, "Tous")} />
    <FilterBar result={visible.length + (visible.length > 1 ? " bulletins" : " bulletin")}
      onReset={juryId || query || status ? () => { setQuery(""); setStatus(""); setParams({}, { replace: true }); } : undefined}
      search={<SearchInput label="Rechercher un étudiant" value={query} onChange={(event) => setQuery(event.target.value)} />}>
      <Select label="Délibération publiée" value={juryId} onChange={(event) => setParams(event.target.value ? { jury: event.target.value } : {}, { replace: true })}>
        <option value="">Toutes les promotions</option>
        {data.juries.filter(({ status: state }) => state === "published").map(({ id, scope, version }) =>
          <option key={id} value={id}>{scope.program} · {scope.cohort} · {scope.period} · {scope.year} · V{version}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {visible.length ? <DataTable key={[juryId, query, status].join("|")} caption="Bulletins" rows={visible} columns={columns} rowKey={({ id }) => id} /> :
        <EmptyState title="Aucun bulletin pour cette sélection" action={!juryId && <Link to="/jurys">Voir les jurys</Link>} />}
    </ListLayout>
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
