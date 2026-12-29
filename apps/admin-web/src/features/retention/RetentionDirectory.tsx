import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Alert, Badge, Button, DataTable, Dialog, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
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
  const search = normalizeSearch(query);
  const filtered = rules.filter((rule) => normalizeSearch([rule.resource, rule.description, retentionActions[rule.action]].join(" ")).includes(search));
  const inView = (rule: RetentionRule, id: typeof filter) => id === "all" || rule.active === (id === "active");
  const visible = filtered.filter((rule) => inView(rule, filter));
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

  return <div className="ui-list-page">
    <PageHeader title="Politiques de rétention" description={"Prochaine échéance simulée : " + (active ? dateFormat.format(nextDate) + " à 02 h UTC" : "aucune")
      + ". Éléments anonymisables dans les simulations du mois : " + anonymizable + "."}
      action={canEditRetention && <Button variant="primary" onClick={() => edit()}><Plus size={18} aria-hidden="true" /> Nouvelle règle</Button>} />
    <div role="status" className="ui-alert ui-alert--success admin-policy-feedback">{message}</div>
    <ListViews label="Statut de la règle" value={filter} onChange={(id) => setFilter(id as typeof filter)}
      views={filters.map(({ id, label }) => ({ id, label, count: filtered.filter((rule) => inView(rule, id)).length }))} />
    <FilterBar result={visible.length + (visible.length > 1 ? " règles" : " règle")} onReset={query || filter !== "all" ? () => { setQuery(""); setFilter("all"); } : undefined}
      search={<SearchInput label="Rechercher une règle de conservation" placeholder="Type de données ou action…" value={query} onChange={(event) => setQuery(event.target.value)} />} />
    <ListLayout>
      {visible.length ? <DataTable key={filter + ":" + query} caption="Règles de conservation" rows={visible} columns={columns} rowKey={(rule) => rule.id} />
        : <EmptyState title="Aucune règle trouvée" description="Modifiez la recherche ou le filtre de statut." />}
    </ListLayout>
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
          {!simulation.result && <Button variant="primary" isLoading={simulate.isPending}
            onClick={() => { if (canEditRetention) simulate.mutate(simulation.rule); }}>Lancer la simulation</Button>}
        </div>
      </div>}
    </Dialog>
  </div>;
}
