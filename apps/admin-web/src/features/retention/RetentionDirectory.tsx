import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, EyeOff, Plus, ShieldCheck } from "lucide-react";
import { Alert, Badge, Button, Card, DataTable, Dialog, EmptyState, PageHeader, SearchInput, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { formatRetention, mockRetention, retentionActions, retentionKey, type RetentionFields, type RetentionRule, type RetentionSimulation } from "@university/mocks/retention/mockRetention";
import { RetentionForm } from "./RetentionForm";

const dateFormat = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" });
const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });
const filters = [{ id: "all", label: "Toutes" }, { id: "active", label: "Actives" }, { id: "inactive", label: "Inactives" }] as const;

export function RetentionDirectory({ rules }: { rules: readonly RetentionRule[] }) {
  const { profile, canEditRetention } = useAdmin();
  const client = useQueryClient();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<typeof filters[number]["id"]>("all");
  const [form, setForm] = useState<{ rule?: RetentionRule }>();
  const [simulation, setSimulation] = useState<{ rule: RetentionRule; result?: RetentionSimulation }>();
  const [message, setMessage] = useState("");
  const save = useMutation({
    mutationFn: (fields: RetentionFields) => mockRetention.save(fields, profile.id, form?.rule?.id),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: retentionKey });
      setMessage(form?.rule ? "Règle enregistrée." : "Règle créée.");
      setForm(undefined);
    },
  });
  const simulate = useMutation({
    mutationFn: (rule: RetentionRule) => mockRetention.simulate(rule.id, profile.id),
    onSuccess: async (result, rule) => {
      await client.invalidateQueries({ queryKey: retentionKey });
      setSimulation({ rule, result });
    },
  });
  const active = rules.filter((rule) => rule.active).length;
  const counts = { all: rules.length, active, inactive: rules.length - active };
  const search = normalizeSearch(query);
  const visible = rules.filter((rule) => (filter === "all" || rule.active === (filter === "active"))
    && normalizeSearch([rule.resource, rule.description, retentionActions[rule.action]].join(" ")).includes(search));
  const now = new Date();
  const monthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);
  const anonymizable = rules.reduce((sum, rule) => rule.action === "anonymize" && rule.lastSimulation
    && Date.parse(rule.lastSimulation.at) >= monthStart ? sum + rule.lastSimulation.count : sum, 0);
  const nextDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, 2));

  function edit(rule?: RetentionRule) {
    save.reset();
    setMessage("");
    setForm({ rule });
  }

  const columns: Column<RetentionRule>[] = [
    { id: "resource", label: "Type de données", render: (rule) => <div className="ui-item-copy"><strong>{rule.resource}</strong>
      {rule.description && <small className="ui-muted">{rule.description}</small>}</div> },
    { id: "duration", label: "Conservation", render: (rule) => formatRetention(rule.duration, rule.unit) },
    { id: "action", label: "Action à l’échéance", render: (rule) => <div className="ui-item-copy">
      <Badge variant={rule.action === "delete" ? "danger" : rule.action === "anonymize" ? "coral" : "default"}>{retentionActions[rule.action]}</Badge>
      {rule.action === "delete" && <small className="ui-muted">Après approbation</small>}
    </div> },
    { id: "last", label: "Dernière simulation", render: (rule) => rule.lastSimulation ?
      <div className="ui-item-copy">{dateTime.format(new Date(rule.lastSimulation.at))}<small className="ui-muted">{rule.lastSimulation.count} éléments à échéance</small></div> : "Jamais" },
    { id: "status", label: "Statut", render: (rule) => <Badge variant={rule.active ? "warning" : "default"}>{rule.active ? "Active" : "Inactive"}</Badge> },
  ];
  if (canEditRetention) columns.push({ id: "actions", label: "Actions", render: (rule) => <div className="ui-inline">
    <Button variant="outline" size="sm" aria-label={"Modifier " + rule.resource} onClick={() => edit(rule)}>Modifier</Button>
    {rule.active && <Button variant="ghost" size="sm" aria-label={"Simuler " + rule.resource}
      onClick={() => { simulate.reset(); setSimulation({ rule }); }}>Simuler</Button>}
  </div> });

  return <div className="ui-dashboard">
    <PageHeader title="Politiques de rétention" description="Définissez les durées de conservation et les actions à l’échéance, puis estimez leur effet sur des données fictives."
      action={canEditRetention && <Button variant="secondary" onClick={() => edit()}><Plus size={18} aria-hidden="true" /> Nouvelle règle</Button>} />
    <div role="status" className="ui-alert ui-alert--success admin-policy-feedback">{message}</div>
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs de rétention">
      <ConfigurationMetric label="Règles actives" value={String(active)} detail={rules.length + " règles configurées"} icon={ShieldCheck} tone="ink" />
      <ConfigurationMetric label="Éléments anonymisables" value={String(anonymizable)} detail="Dernières simulations du mois" icon={EyeOff} tone="coral" />
      <ConfigurationMetric label="Prochaine échéance simulée" value={active ? dateFormat.format(nextDate) : "Aucune"}
        detail={active ? "Fenêtre de traitement à 02 h UTC" : undefined} icon={CalendarClock} />
    </section>
    <Card className="ui-panel admin-configuration-list">
      <div className="ui-panel-header">
        <h2>Règles de conservation des données</h2>
        <div className="ui-inline" role="group" aria-label="Filtrer les règles par statut">
          {filters.map(({ id, label }) => <Button key={id} size="sm" aria-pressed={filter === id}
            variant={filter === id ? "primary" : "outline"} onClick={() => setFilter(id)}>{label} ({counts[id]})</Button>)}
        </div>
      </div>
      <SearchInput label="Rechercher une règle de conservation" placeholder="Type de données, description ou action…" value={query} onChange={(event) => setQuery(event.target.value)} />
      {visible.length ? <DataTable key={filter + ":" + query} caption="Règles de conservation" rows={visible} columns={columns} rowKey={(rule) => rule.id} pageSize={8} />
        : <EmptyState title="Aucune règle trouvée" description="Modifiez la recherche ou le filtre de statut." />}
    </Card>
    <Dialog title={form?.rule ? "Modifier la règle" : "Nouvelle règle"} open={Boolean(form)} onClose={() => { if (!save.isPending) setForm(undefined); }}>
      {form && <RetentionForm rule={form.rule} pending={save.isPending} error={save.error?.message} onClose={() => setForm(undefined)}
        onSave={(fields) => { if (canEditRetention) save.mutate(fields); }} />}
    </Dialog>
    <Dialog title="Simuler la règle" open={Boolean(simulation)} onClose={() => { if (!simulate.isPending) setSimulation(undefined); }}>
      {simulation && <div className="ui-stack">
        <p><strong>{simulation.rule.resource}</strong> · {formatRetention(simulation.rule.duration, simulation.rule.unit)}</p>
        <p>Action prévue à l’échéance · {retentionActions[simulation.rule.action]}{simulation.rule.action === "delete" ? " après approbation" : ""}</p>
        <div role="status" className="ui-alert ui-alert--success admin-policy-feedback">
          {simulation.result ? simulation.result.count + " éléments fictifs arrivés à échéance." : ""}
        </div>
        {simulate.error && <Alert tone="danger">{simulate.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" disabled={simulate.isPending} onClick={() => setSimulation(undefined)}>{simulation.result ? "Terminer" : "Annuler"}</Button>
          {!simulation.result && <Button variant="secondary" isLoading={simulate.isPending}
            onClick={() => { if (canEditRetention) simulate.mutate(simulation.rule); }}>Lancer la simulation</Button>}
        </div>
      </div>}
    </Dialog>
  </div>;
}
