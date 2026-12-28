import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Hash, Plus, RefreshCw, Zap } from "lucide-react";
import { Alert, Badge, Button, Card, DataTable, Dialog, EmptyState, PageHeader, SearchInput, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { currentCounter, mockNumbering, nextNumber, nextReset, numberingKey, resetPolicies, type NumberSequence, type ResetPolicy, type SequenceFields } from "@university/mocks/numbering/mockNumbering";
import { SequenceForm } from "./SequenceForm";

type SequenceAction = { type: "create" } | { type: "edit" | "reset" | "simulate"; sequence: NumberSequence };
const resetDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeZone: "UTC" });

export function NumberingDirectory({ state }: { state: ReturnType<typeof mockNumbering.read> }) {
  const { profile, canEditNumbering } = useAdmin();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [policy, setPolicy] = useState<ResetPolicy | "">("");
  const [action, setAction] = useState<SequenceAction>();
  const [notice, setNotice] = useState("");
  const mutation = useMutation({
    mutationFn: async (fields?: SequenceFields) => {
      if (!action || !canEditNumbering) throw new Error("Vous ne disposez pas du droit de modifier les séquences.");
      if (action.type === "reset") {
        await mockNumbering.resetCounter(action.sequence.id, profile.id);
        return "Compteur réinitialisé.";
      }
      if (action.type === "simulate") {
        const identifier = await mockNumbering.simulate(action.sequence.id, profile.id);
        return "Identifiant simulé : " + identifier + ".";
      }
      if (!fields) throw new Error("Renseignez les informations de la séquence.");
      await mockNumbering.save(fields, profile.id, action.type === "edit" ? action.sequence.id : undefined);
      return action.type === "create" ? "Séquence créée." : "Séquence modifiée.";
    },
    onSuccess: async (message) => {
      await queryClient.invalidateQueries({ queryKey: numberingKey });
      setAction(undefined);
      setNotice(message);
    },
  });

  const { sequences, last } = state;
  const active = sequences.filter((entry) => entry.active).length;
  const reset = nextReset(sequences);
  const now = new Date();
  const issued = new Set(state.issued);
  const matches = sequences.filter((entry) => (!policy || entry.resetPolicy === policy)
    && normalizeSearch([entry.label, entry.prefix, entry.mask].join(" ")).includes(normalizeSearch(search)));
  const isForm = action?.type === "create" || action?.type === "edit";
  const confirmation = action?.type === "reset" || action?.type === "simulate" ? action : undefined;

  function open(next: SequenceAction) {
    mutation.reset();
    setNotice("");
    setAction(next);
  }
  function close() {
    if (!mutation.isPending) setAction(undefined);
  }

  const columns: Column<NumberSequence>[] = [
    { id: "name", label: "Séquence", render: (entry) => <strong>{entry.label}</strong> },
    { id: "prefix", label: "Préfixe", render: (entry) => <Badge>{entry.prefix}</Badge> },
    { id: "mask", label: "Format", render: (entry) => <code>{entry.mask}</code> },
    { id: "counter", label: "Compteur", render: (entry) => currentCounter(entry, now) },
    { id: "reset", label: "Réinitialisation", render: (entry) => <Badge variant={entry.resetPolicy === "yearly" ? "warning" : entry.resetPolicy === "monthly" ? "coral" : "default"}>{resetPolicies[entry.resetPolicy]}</Badge> },
    { id: "preview", label: "Prochain numéro", render: (entry) => <code className="admin-number-preview">{nextNumber(entry, issued, now).identifier}</code> },
    { id: "status", label: "Statut", render: ({ active: enabled }) => <Badge variant={enabled ? "success" : "default"}>{enabled ? "Active" : "Inactive"}</Badge> },
  ];
  if (canEditNumbering) columns.push({
    id: "actions", label: "Actions", render: (sequence) => <div className="ui-inline admin-configuration-actions">
      <Button variant="outline" size="sm" aria-label={"Configurer " + sequence.label} onClick={() => open({ type: "edit", sequence })}>Configurer</Button>
      <Button variant="ghost" size="sm" disabled={!sequence.active} aria-label={"Simuler " + sequence.label}
        onClick={() => open({ type: "simulate", sequence })}>Simuler</Button>
      <Button variant="ghost" size="sm" disabled={currentCounter(sequence, now) === 0} aria-label={"Réinitialiser " + sequence.label}
        onClick={() => open({ type: "reset", sequence })}>Réinitialiser</Button>
    </div>,
  });

  return <div className="ui-dashboard">
    <PageHeader title="Numérotation automatique" description="Configurez les séquences d’identifiants et simulez leur génération."
      action={canEditNumbering && <Button variant="secondary" onClick={() => open({ type: "create" })}><Plus size={18} aria-hidden="true" /> Nouvelle séquence</Button>} />
    {notice && <Alert tone="success">{notice}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs de numérotation">
      <ConfigurationMetric label="Séquences actives" value={active + " / " + sequences.length} icon={Zap} tone="ink" />
      <ConfigurationMetric label="Prochaine réinitialisation" value={reset ? resetDate.format(reset) : "Aucune planifiée"} icon={RefreshCw} tone="coral" />
      <ConfigurationMetric label="Dernier identifiant simulé" value={last?.identifier ?? "Aucun"} detail={last?.sequenceLabel} icon={Hash} />
    </section>
    <Card className="ui-panel admin-configuration-list">
      <div className="ui-panel-header">
        <h2>Séquences configurées</h2>
        <div className="ui-inline" role="group" aria-label="Filtrer par réinitialisation">
          <Button size="sm" variant={policy ? "outline" : "primary"} aria-pressed={!policy} onClick={() => setPolicy("")}>Toutes ({sequences.length})</Button>
          {Object.entries(resetPolicies).map(([id, label]) => <Button key={id} size="sm" variant={policy === id ? "primary" : "outline"}
            aria-pressed={policy === id} onClick={() => setPolicy(id as ResetPolicy)}>{label}</Button>)}
        </div>
      </div>
      <SearchInput label="Rechercher une séquence" placeholder="Nom, préfixe ou format…" value={search} onChange={(event) => setSearch(event.target.value)} />
      {matches.length ? <DataTable key={policy + search} caption="Séquences d’identifiants" rows={matches} columns={columns}
        rowKey={({ id }) => id} pageSize={8} /> :
        <EmptyState title="Aucune séquence trouvée" description="Modifiez la recherche ou le filtre." />}
    </Card>
    <Dialog title={action?.type === "edit" ? "Configurer la séquence" : "Nouvelle séquence"} open={isForm} onClose={close}>
      {isForm && <SequenceForm sequence={action.type === "edit" ? action.sequence : undefined} pending={mutation.isPending}
        error={mutation.error?.message} onClose={close} onSubmit={(fields) => mutation.mutate(fields)} />}
    </Dialog>
    <Dialog title={confirmation?.type === "reset" ? "Réinitialiser le compteur ?" : "Simuler un identifiant ?"}
      open={Boolean(confirmation)} onClose={close}>
      {confirmation && <div className="ui-stack">
        <p><strong>{confirmation.sequence.label}</strong></p>
        {confirmation.type === "reset"
          ? <p>Le compteur revient à zéro. Les identifiants déjà attribués dans la démonstration restent réservés.</p>
          : <p>La simulation utilise le prochain numéro disponible et avance le compteur de démonstration.</p>}
        {mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" disabled={mutation.isPending} onClick={close}>Annuler</Button>
          <Button variant={confirmation.type === "reset" ? "danger" : "secondary"} isLoading={mutation.isPending}
            onClick={() => mutation.mutate(undefined)}>{confirmation.type === "reset" ? "Confirmer la réinitialisation" : "Lancer la simulation"}</Button>
        </div>
      </div>}
    </Dialog>
  </div>;
}
