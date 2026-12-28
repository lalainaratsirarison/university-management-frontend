import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Activity, AlertTriangle, CreditCard, History, Mail, MessageSquare, Network, Play, RefreshCw, Wifi } from "lucide-react";
import { Alert, Badge, Button, Card, DataTable, Dialog, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { normalizeSearch } from "@university/mocks/roles/models";
import { integrations, jobs, operationDate, type IntegrationId, type JobId, type JobRun, type OperationsState } from "@university/mocks/operations/models";
import { mockOperations, operationsKey } from "@university/mocks/operations/mockOperations";

type Job = typeof jobs[number];
const connectorIcons = { payment: CreditCard, sms: MessageSquare, mail: Mail, ent: Network };
const duration = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

export function JobsAndIntegrations({ state }: { state: OperationsState }) {
  const { profile, canReadJobs, canExecuteJobs, canReadIntegrations, canTestIntegrations } = useAdmin();
  const client = useQueryClient();
  const [search, setSearch] = useState("");
  const [jobToRun, setJobToRun] = useState<JobId>();
  const [history, setHistory] = useState<Job>();
  const [notice, setNotice] = useState<{ text: string; success: boolean }>();
  const run = useMutation({
    mutationFn: (id: JobId) => {
      if (!canExecuteJobs) throw new Error("L’exécution de cette tâche n’est pas autorisée.");
      return mockOperations.runJob(id, profile.id);
    },
    onSuccess: async (result) => {
      await client.invalidateQueries({ queryKey: operationsKey });
      setJobToRun(undefined);
      setNotice({ text: result.detail, success: result.success });
    },
  });
  const test = useMutation({
    mutationFn: (id: IntegrationId) => {
      if (!canTestIntegrations) throw new Error("Le test de ce connecteur n’est pas autorisé.");
      return mockOperations.testIntegration(id, profile.id);
    },
    onSuccess: async (result, id) => {
      await client.invalidateQueries({ queryKey: operationsKey });
      const name = integrations.find((item) => item.id === id)?.name;
      setNotice({ success: result.latency !== null, text: result.latency === null
        ? "Connecteur ENT dégradé : certificat à renouveler."
        : name + " · Réponse simulée en " + result.latency + " ms." });
    },
  });
  const lastRuns = new Map([...state.runs].reverse().map((entry) => [entry.jobId, entry]));
  const failures = [...lastRuns.values()].filter(({ success }) => !success);
  const backupFailed = failures.some(({ jobId }) => jobId === "backup");
  const recent = state.runs.filter(({ at }) => new Date(at).getTime() >= Date.now() - 86_400_000);
  const query = normalizeSearch(search);
  const shownJobs = jobs.filter(({ name, description }) => normalizeSearch(name + " " + description).includes(query));
  const shownIntegrations = integrations.filter(({ name, description }) => normalizeSearch(name + " " + description).includes(query));
  const historyRuns = state.runs.filter(({ jobId }) => jobId === history?.id);

  function openRun(id: JobId) {
    run.reset();
    setNotice(undefined);
    setJobToRun(id);
  }

  const historyColumns: Column<JobRun>[] = [
    { id: "at", label: "Date", render: (row) => operationDate.format(new Date(row.at)) },
    { id: "status", label: "Statut", render: (row) => <Badge variant={row.success ? "success" : "danger"}>{row.success ? "Succès" : "Échec"}</Badge> },
    { id: "detail", label: "Résultat", render: (row) => row.detail },
  ];

  return <div className="ui-dashboard">
    <PageHeader title="Jobs et intégrations" description="Supervisez les tâches planifiées et testez les connecteurs du portail en simulation."
      action={canExecuteJobs && <Button variant="secondary" onClick={() => openRun(jobs[0].id)}><Play size={17} aria-hidden="true" /> Exécuter maintenant</Button>} />
    {notice && <Alert tone={notice.success ? "success" : "danger"}>{notice.text}</Alert>}
    {test.error && <Alert tone="danger">{test.error.message}</Alert>}
    {canReadJobs && <section className="admin-operations-grid" aria-label="Santé des jobs">
      <Card tone="ink" className="ui-panel">
        <div className="ui-panel-header"><h2>Santé de l’orchestrateur</h2><Activity size={22} aria-hidden="true" /></div>
        <p>{jobs.length} tâches planifiées</p>
        <dl className="admin-operations-counts">
          <div><dt>Exécutions (24 h)</dt><dd>{recent.length}</dd></div>
          <div><dt>Succès</dt><dd>{recent.filter(({ success }) => success).length}</dd></div>
          <div><dt>Incidents ouverts</dt><dd>{failures.length}</dd></div>
        </dl>
      </Card>
      <Card tone={failures.length ? "coral" : "surface"} className="ui-panel">
        <div className="ui-panel-header"><h2>{failures.length ? failures.length + " incident" + (failures.length > 1 ? "s" : "") : "Aucun incident"}</h2><AlertTriangle size={22} aria-hidden="true" /></div>
        <p>{backupFailed ? "La dernière exécution de la sauvegarde simulée a échoué." : "Les dernières exécutions se sont terminées correctement."}</p>
        {backupFailed && canExecuteJobs && <div><Button onClick={() => openRun("backup")}><RefreshCw size={16} aria-hidden="true" /> Relancer la sauvegarde</Button></div>}
      </Card>
    </section>}
    <SearchInput label="Rechercher un job ou un connecteur" placeholder="Nom d’une tâche ou d’un connecteur…" value={search} onChange={(event) => setSearch(event.target.value)} />
    {canReadJobs && <section className="ui-stack" aria-labelledby="job-list">
      <h2 id="job-list">Tâches planifiées</h2>
      {!shownJobs.length && <p className="ui-muted">Aucune tâche trouvée.</p>}
      {shownJobs.map((job) => {
        const last = lastRuns.get(job.id);
        return <Card key={job.id} className="admin-job-row">
          <div className="ui-item-copy"><strong>{job.name}</strong><small className="ui-muted">{job.description}</small></div>
          <dl className="admin-job-details">
            <div><dt>Fréquence</dt><dd>{job.schedule}</dd></div>
            <div><dt>Dernière exécution</dt><dd>{last ? operationDate.format(new Date(last.at)) : "Jamais"}</dd></div>
            <div><dt>Durée</dt><dd>{last ? duration.format(last.duration) + " s" : "—"}</dd></div>
          </dl>
          {last && <Badge variant={last.success ? "success" : "danger"}>{last.success ? "Succès" : "Échec"}</Badge>}
          <div className="ui-inline">
            <Button variant="ghost" size="sm" aria-label={"Historique de " + job.name} onClick={() => setHistory(job)}><History size={16} aria-hidden="true" /> Historique</Button>
            {canExecuteJobs && <Button variant="outline" size="sm" aria-label={"Relancer " + job.name} onClick={() => openRun(job.id)}>Relancer</Button>}
          </div>
        </Card>;
      })}
    </section>}
    {canReadIntegrations && <section className="ui-stack" aria-labelledby="integration-list">
      <h2 id="integration-list">Intégrations externes</h2>
      {!shownIntegrations.length && <p className="ui-muted">Aucun connecteur trouvé.</p>}
      <div className="admin-connectors">
        {shownIntegrations.map((integration) => {
          const Icon = connectorIcons[integration.id];
          const latest = state.tests[integration.id];
          return <Card key={integration.id} className="ui-panel">
            <div className="ui-panel-header">
              <span className="admin-configuration-icon"><Icon size={20} aria-hidden="true" /></span>
              <div className="ui-item-copy"><h3>{integration.name}</h3><small className="ui-muted">{integration.description}</small></div>
              <Badge variant={integration.latency === null ? "danger" : "success"}>{integration.latency === null ? "Dégradé" : "Connecté"}</Badge>
            </div>
            <div className="ui-panel-header">
              <small className="ui-muted">{integration.latency === null ? "Certificat à renouveler" : "Latence simulée : " + integration.latency + " ms"}
                {latest && <> · Testé le {operationDate.format(new Date(latest.at))}</>}</small>
              {canTestIntegrations && <Button variant="outline" size="sm" aria-label={"Tester " + integration.name}
                disabled={test.isPending} isLoading={test.isPending && test.variables === integration.id}
                onClick={() => { setNotice(undefined); test.mutate(integration.id); }}><Wifi size={16} aria-hidden="true" /> Tester</Button>}
            </div>
          </Card>;
        })}
      </div>
    </section>}
    <Dialog title="Exécuter une tâche" open={Boolean(jobToRun)} onClose={() => { if (!run.isPending) setJobToRun(undefined); }}>
      {jobToRun && <form className="ui-form" onSubmit={(event) => { event.preventDefault(); if (!run.isPending) run.mutate(jobToRun); }}>
        <Select label="Tâche à exécuter" value={jobToRun} disabled={run.isPending} onChange={(event) => setJobToRun(event.target.value as JobId)}>
          {jobs.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </Select>
        {run.error && <Alert tone="danger">{run.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" disabled={run.isPending} onClick={() => setJobToRun(undefined)}>Annuler</Button>
          <Button type="submit" variant="secondary" isLoading={run.isPending}>Lancer la simulation</Button>
        </div>
      </form>}
    </Dialog>
    <Dialog title={history ? "Historique · " + history.name : "Historique"} open={Boolean(history)} onClose={() => setHistory(undefined)}>
      {history && <DataTable caption="Exécutions simulées" rows={historyRuns} columns={historyColumns} rowKey={(row) => row.id} pageSize={5} />}
    </Dialog>
  </div>;
}
