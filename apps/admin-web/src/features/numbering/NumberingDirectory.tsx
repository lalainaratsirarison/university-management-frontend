import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Alert, Badge, Button, DataTable, Dialog, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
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
  const reset = nextReset(sequences);
  const now = new Date();
  const issued = new Set(state.issued);
  const filtered = sequences.filter((entry) => normalizeSearch([entry.label, entry.prefix, entry.mask].join(" ")).includes(normalizeSearch(search)));
  const matches = filtered.filter((entry) => !policy || entry.resetPolicy === policy);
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
    { id: "name", label: "Séquence", render: (entry) => <div className="ui-item-copy"><strong>{entry.label}</strong><small className="ui-muted">Préfixe {entry.prefix}</small></div> },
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

  return <div className="ui-list-page">
    <PageHeader title="Numérotation automatique" description={"Prochaine réinitialisation : " + (reset ? resetDate.format(reset) : "aucune planifiée")
      + (last ? ". Dernier identifiant simulé : " + last.identifier + " (" + last.sequenceLabel + ")" : "")}
      action={canEditNumbering && <Button variant="primary" onClick={() => open({ type: "create" })}><Plus size={18} aria-hidden="true" /> Nouvelle séquence</Button>} />
    {notice && <Alert tone="success">{notice}</Alert>}
    <ListViews label="Réinitialisation" value={policy} onChange={(id) => setPolicy(id as ResetPolicy | "")} views={[{ id: "", label: "Toutes", count: filtered.length },
      ...Object.entries(resetPolicies).map(([id, label]) => ({ id, label, count: filtered.filter((entry) => entry.resetPolicy === id).length }))]} />
    <FilterBar result={matches.length + (matches.length > 1 ? " séquences" : " séquence")} onReset={policy || search ? () => { setPolicy(""); setSearch(""); } : undefined}
      search={<SearchInput label="Rechercher une séquence" placeholder="Nom, préfixe ou format…" value={search} onChange={(event) => setSearch(event.target.value)} />} />
    <ListLayout>
      {matches.length ? <DataTable key={policy + search} caption="Séquences d’identifiants" rows={matches} columns={columns}
        rowKey={({ id }) => id} /> :
        <EmptyState title="Aucune séquence trouvée" description="Modifiez la recherche ou le filtre." />}
    </ListLayout>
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
