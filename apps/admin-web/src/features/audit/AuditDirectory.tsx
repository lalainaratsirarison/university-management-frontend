import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { Alert, Badge, Button, Card, DataTable, Dialog, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, Select, Skeleton, type BadgeProps, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { accountName } from "@university/mocks/accounts/models";
import { normalizeSearch } from "@university/mocks/roles/models";
import { downloadAudit } from "@university/mocks/audit/exportAudit";
import { auditActions, type AuditEvent, type AuditOutcome } from "@university/mocks/audit/models";
import { useAudit } from "@university/mocks/audit/useAudit";

const outcomes: Record<AuditOutcome, { label: string; tone: BadgeProps["variant"] }> = {
  success: { label: "Succès", tone: "success" },
  recorded: { label: "Enregistré", tone: "default" },
  blocked: { label: "Bloqué", tone: "danger" },
};
const modules = [...new Set(Object.values(auditActions).map(({ module }) => module))];
const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });

export function AuditDirectory({ title, description, accountId }: { title: string; description: string; accountId?: string }) {
  const { accounts } = useAdmin();
  const audit = useAudit();
  const [search, setSearch] = useState("");
  const [actor, setActor] = useState("");
  const [module, setModule] = useState("");
  const [outcome, setOutcome] = useState("");
  const [period, setPeriod] = useState("");
  const [selected, setSelected] = useState<AuditEvent>();
  const byId = new Map(accounts.map((account) => [account.id, account]));
  function actorLabel(id: string | null) {
    if (!id) return "Non identifié";
    const account = byId.get(id);
    return account ? accountName(account) : id;
  }

  const events = (audit.data ?? []).filter((event) => !accountId || event.actorId === accountId || event.subjectId === accountId);
  const threshold = period ? Date.now() - Number(period) * 86_400_000 : 0;
  const filtered = events.filter((event) => {
    const action = auditActions[event.action];
    const terms = [actorLabel(event.actorId), actorLabel(event.subjectId ?? null), action.label, action.module,
      event.target, event.ip, event.device, event.detail];
    return normalizeSearch(terms.join(" ")).includes(normalizeSearch(search))
      && (!actor || (event.actorId ?? "unknown") === actor)
      && (!module || action.module === module)
      && new Date(event.at).getTime() >= threshold;
  });
  const matches = filtered.filter((event) => !outcome || event.outcome === outcome);
  const columns: Column<AuditEvent>[] = [
    { id: "date", label: "Date et heure", compare: (a, b) => a.at.localeCompare(b.at),
      render: (event) => dateTime.format(new Date(event.at)) },
    { id: "actor", label: "Acteur", render: (event) => actorLabel(event.actorId) },
    { id: "action", label: "Action", render: (event) => <><strong>{auditActions[event.action].label}</strong>
      <small className="admin-security-secondary ui-muted">{event.target}</small></> },
    { id: "module", label: "Module", render: (event) => <Badge>{auditActions[event.action].module}</Badge> },
    { id: "status", label: "Statut", render: (event) => <Badge variant={outcomes[event.outcome].tone}>{outcomes[event.outcome].label}</Badge> },
    { id: "details", label: "Détail", render: (event) => <Button variant="ghost" size="sm"
      aria-label={"Voir le détail de " + auditActions[event.action].label + " · " + event.target}
      onClick={() => setSelected(event)}><Eye size={16} aria-hidden="true" /> Voir</Button> },
  ];
  function exportResults() {
    downloadAudit([["Date", "Acteur", "Action", "Module", "Cible", "Statut", "Adresse IP", "Appareil"],
      ...matches.map((event) => [event.at, actorLabel(event.actorId), auditActions[event.action].label, auditActions[event.action].module,
        event.target, outcomes[event.outcome].label, event.ip ?? "", event.device ?? ""])]);
  }

  return <div className="ui-list-page">
    <PageHeader title={title} description={description} action={<Button variant="primary"
      disabled={matches.length === 0} onClick={exportResults}><Download size={18} aria-hidden="true" /> Exporter en CSV</Button>} />
    {audit.isPending ? <Card className="ui-panel"><Skeleton label="Chargement du journal" /></Card> :
      audit.isError ? <Alert tone="danger">Impossible de charger le journal.
        <Button variant="ghost" onClick={() => { void audit.refetch(); }}>Réessayer</Button>
      </Alert> : <>
        <ListViews label="Statut de l’événement" value={outcome} onChange={setOutcome} views={[{ id: "", label: "Tous", count: filtered.length },
          ...Object.entries(outcomes).map(([id, { label }]) => ({ id, label, count: filtered.filter((event) => event.outcome === id).length }))]} />
        <FilterBar result={matches.length + (matches.length > 1 ? " événements" : " événement")}
          onReset={search || actor || module || outcome || period ? () => { setSearch(""); setActor(""); setModule(""); setOutcome(""); setPeriod(""); } : undefined} search={
          <SearchInput label="Rechercher dans le journal" placeholder="Action, acteur ou adresse IP…" value={search}
            onChange={(event) => setSearch(event.target.value)} />}>
          {!accountId && <Select aria-label="Filtrer par acteur" value={actor} onChange={(event) => setActor(event.target.value)}>
            <option value="">Tous les acteurs</option>
            {accounts.map((account) => <option key={account.id} value={account.id}>{accountName(account)}</option>)}
            <option value="unknown">Non identifié</option>
          </Select>}
          <Select aria-label="Filtrer par module" value={module} onChange={(event) => setModule(event.target.value)}>
            <option value="">Tous les modules</option>{modules.map((entry) => <option key={entry}>{entry}</option>)}
          </Select>
          <Select aria-label="Filtrer par période" value={period} onChange={(event) => setPeriod(event.target.value)}>
            <option value="">Toute la période</option><option value="1">24 dernières heures</option>
            <option value="7">7 derniers jours</option><option value="30">30 derniers jours</option>
          </Select>
        </FilterBar>
        <ListLayout>
          {matches.length ? <DataTable key={[search, actor, module, outcome, period].join("|")} caption="Événements du journal d’audit"
            rows={matches} columns={columns} rowKey={(event) => event.id} /> :
            <EmptyState title="Aucun événement trouvé" description="Modifiez les critères pour consulter d’autres événements." />}
        </ListLayout>
      </>}
    <Dialog open={Boolean(selected)} title="Détail de l’événement" onClose={() => setSelected(undefined)}>
      {selected && <dl className="admin-record-values">
        <div><dt>Action</dt><dd>{auditActions[selected.action].label}</dd></div>
        <div><dt>Horodatage</dt><dd>{dateTime.format(new Date(selected.at))}</dd></div>
        <div><dt>Acteur</dt><dd>{actorLabel(selected.actorId)}</dd></div>
        <div><dt>Cible</dt><dd>{selected.target}</dd></div>
        {selected.subjectId && <div><dt>Compte concerné</dt><dd>{actorLabel(selected.subjectId)}</dd></div>}
        <div><dt>Statut</dt><dd><Badge variant={outcomes[selected.outcome].tone}>{outcomes[selected.outcome].label}</Badge></dd></div>
        {selected.ip && <div><dt>Adresse IP</dt><dd>{selected.ip}</dd></div>}
        {selected.device && <div><dt>Appareil</dt><dd>{selected.device}</dd></div>}
        {selected.detail && <div><dt>Information</dt><dd>{selected.detail}</dd></div>}
      </dl>}
    </Dialog>
  </div>;
}
