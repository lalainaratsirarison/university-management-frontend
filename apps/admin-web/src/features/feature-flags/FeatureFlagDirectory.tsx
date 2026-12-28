import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Flag, FlaskConical, Plus, ToggleLeft } from "lucide-react";
import { Alert, Badge, Button, Card, DataTable, Dialog, EmptyState, PageHeader, SearchInput, Toggle, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { audiences, environments, featureFlagsKey, flagId, mockFeatureFlags, type FeatureFlag, type FlagEnvironment, type FlagFields } from "@university/mocks/feature-flags/mockFeatureFlags";
import { FeatureFlagForm } from "./FeatureFlagForm";

type FlagChange = { type: "save"; fields: FlagFields; id?: string } | { type: "toggle"; flag: FeatureFlag; enabled: boolean };

export function FeatureFlagDirectory({ flags }: { flags: readonly FeatureFlag[] }) {
  const { profile, canEditFlags } = useAdmin();
  const queryClient = useQueryClient();
  const [environment, setEnvironment] = useState<FlagEnvironment | "">("");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<{ flag?: FeatureFlag }>();
  const [notice, setNotice] = useState("");
  const mutation = useMutation({
    mutationFn: async (change: FlagChange) => {
      if (!canEditFlags) throw new Error("Vous ne disposez pas du droit de modifier les flags.");
      if (change.type === "toggle") {
        await mockFeatureFlags.setEnabled(flagId(change.flag), change.enabled, profile.id);
        return change.enabled ? "Flag activé." : "Flag désactivé.";
      }
      await mockFeatureFlags.save(change.fields, profile.id, change.id);
      return change.id ? "Flag modifié." : "Flag créé.";
    },
    onSuccess: async (message, change) => {
      await queryClient.invalidateQueries({ queryKey: featureFlagsKey });
      if (change.type === "save") setForm(undefined);
      setNotice(message);
    },
  });

  const active = flags.filter(({ enabled }) => enabled);
  const pilot = active.filter((entry) => entry.environment === "staging" || entry.audience === "beta").length;
  const matches = flags.filter((entry) => (!environment || entry.environment === environment)
    && normalizeSearch([entry.name, entry.key, entry.description, audiences[entry.audience]].join(" ")).includes(normalizeSearch(search)));

  function open(flag?: FeatureFlag) {
    mutation.reset();
    setNotice("");
    setForm({ flag });
  }

  const columns: Column<FeatureFlag>[] = [
    { id: "name", label: "Fonctionnalité", render: (entry) => <div className="ui-item-copy"><strong>{entry.name}</strong>
      {entry.description && <small className="ui-muted">{entry.description}</small>}</div> },
    { id: "key", label: "Clé technique", render: (entry) => <Badge><code>{entry.key}</code></Badge> },
    { id: "environment", label: "Environnement", render: (entry) => <Badge variant={entry.environment === "production" ? "warning" : "coral"}>{environments[entry.environment]}</Badge> },
    { id: "audience", label: "Cible", render: (entry) => <Badge variant={entry.audience === "beta" ? "coral" : "default"}>{audiences[entry.audience]}</Badge> },
    { id: "state", label: "État", render: (entry) => canEditFlags ? <Toggle
      aria-label={"État de " + entry.name + " · " + environments[entry.environment]} checked={entry.enabled} disabled={mutation.isPending}
      onChange={(event) => { setNotice(""); mutation.mutate({ type: "toggle", flag: entry, enabled: event.target.checked }); }}>
      {entry.enabled ? "Actif" : "Inactif"}
    </Toggle> : <Badge variant={entry.enabled ? "success" : "default"}>{entry.enabled ? "Actif" : "Inactif"}</Badge> },
  ];
  if (canEditFlags) columns.push({ id: "edit", label: "Action", render: (entry) => <Button variant="ghost" size="sm" disabled={mutation.isPending}
    aria-label={"Modifier " + entry.name + " · " + environments[entry.environment]} onClick={() => open(entry)}>Modifier</Button> });

  return <div className="ui-dashboard">
    <PageHeader title="Feature flags" description="Pilotez l’activation des fonctionnalités simulées par environnement et par cible."
      action={canEditFlags && <Button variant="secondary" disabled={mutation.isPending} onClick={() => open()}><Plus size={18} aria-hidden="true" /> Nouveau flag</Button>} />
    {notice && <Alert tone="success">{notice}</Alert>}
    {!form && mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs des feature flags">
      <ConfigurationMetric label="Flags actifs" value={String(active.length)} icon={Flag} tone="ink" />
      <ConfigurationMetric label="En test ou en bêta" value={String(pilot)} icon={FlaskConical} tone="coral" />
      <ConfigurationMetric label="Flags désactivés" value={String(flags.length - active.length)} icon={ToggleLeft} />
    </section>
    <Card className="ui-panel admin-configuration-list">
      <div className="ui-panel-header">
        <h2>Liste des fonctionnalités</h2>
        <div className="ui-inline" role="group" aria-label="Filtrer par environnement">
          <Button size="sm" variant={environment ? "outline" : "primary"} aria-pressed={!environment} onClick={() => setEnvironment("")}>Tous</Button>
          {Object.entries(environments).map(([id, label]) => <Button key={id} size="sm" variant={id === environment ? "primary" : "outline"}
            aria-pressed={id === environment} onClick={() => setEnvironment(id as FlagEnvironment)}>{label}</Button>)}
        </div>
      </div>
      <SearchInput label="Rechercher un flag" placeholder="Nom, clé technique ou cible…" value={search} onChange={(event) => setSearch(event.target.value)} />
      {matches.length ? <DataTable key={environment + search} rows={matches} columns={columns} caption="Fonctionnalités configurées"
        rowKey={flagId} pageSize={8} /> :
        <EmptyState title="Aucun flag trouvé" description="Modifiez la recherche ou l’environnement." />}
    </Card>
    <Dialog title={form?.flag ? "Modifier le flag" : "Nouveau flag"} open={Boolean(form)}
      onClose={() => { if (!mutation.isPending) setForm(undefined); }}>
      {form && <FeatureFlagForm flag={form.flag} pending={mutation.isPending} error={mutation.error?.message}
        onClose={() => setForm(undefined)} onSubmit={(fields) => mutation.mutate({
          type: "save", fields, id: form.flag ? flagId(form.flag) : undefined,
        })} />}
    </Dialog>
  </div>;
}
