import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Database, History, Plus } from "lucide-react";
import { Alert, Badge, Button, Card, DataTable, Dialog, EmptyState, Metric, PageHeader, SearchInput, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { normalizeSearch } from "@university/mocks/roles/models";
import { categories, mockReferences, referencesKey, type ReferenceCategory, type ReferenceEntry, type ReferenceFields } from "@university/mocks/references/mockReferences";
import { ReferenceForm } from "./ReferenceForm";

type Action = { kind: "create" } | { kind: "edit" | "status"; entry: ReferenceEntry };
const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Indian/Antananarivo" });

export function ReferenceDirectory({ entries }: { entries: readonly ReferenceEntry[] }) {
  const { profile, canCreateReferences, canEditReferences, canArchiveReferences } = useAdmin();
  const queryClient = useQueryClient();
  const [category, setCategory] = useState<ReferenceCategory>("countries");
  const [query, setQuery] = useState("");
  const [action, setAction] = useState<Action>();
  const [notice, setNotice] = useState("");
  const mutation = useMutation({
    mutationFn: async (input?: ReferenceFields) => {
      if (action?.kind === "create" && input && canCreateReferences) {
        await mockReferences.create(category, input, profile.id);
        return "Entrée ajoutée.";
      }
      if (action?.kind === "edit" && input && canEditReferences) {
        await mockReferences.update(category, action.entry.code, input, profile.id);
        return "Entrée modifiée.";
      }
      if (action?.kind === "status" && canArchiveReferences) {
        await mockReferences.setActive(category, action.entry.code, !action.entry.active, profile.id);
        return action.entry.active ? "Entrée désactivée." : "Entrée activée.";
      }
      throw new Error("Vous ne disposez pas du droit requis pour cette action.");
    },
    onSuccess: async (message) => {
      await queryClient.invalidateQueries({ queryKey: referencesKey });
      setAction(undefined);
      setNotice(message);
    },
  });

  const selected = categories.find(({ id }) => id === category);
  const categoryEntries = entries.filter((entry) => entry.category === category);
  const search = normalizeSearch(query);
  const matches = categoryEntries.filter(({ code, label, description }) => normalizeSearch([code, label, description].join(" ")).includes(search))
    .sort((a, b) => a.order - b.order || a.label.localeCompare(b.label, "fr"));
  const activeCount = entries.filter(({ active }) => active).length;
  const lastChange = entries.reduce((latest, entry) => entry.updatedAt && entry.updatedAt > latest ? entry.updatedAt : latest, "");
  const nextOrder = Math.min(9999, categoryEntries.reduce((max, entry) => Math.max(max, entry.order), 0) + 10);
  const statusTarget = action?.kind === "status" ? action.entry : undefined;

  function open(next: Action) {
    mutation.reset();
    setNotice("");
    setAction(next);
  }
  function close() {
    if (!mutation.isPending) setAction(undefined);
  }

  const columns: Column<ReferenceEntry>[] = [
    { id: "code", label: "Code", render: ({ code }) => <code>{code}</code> },
    { id: "label", label: "Libellé", compare: (a, b) => a.label.localeCompare(b.label, "fr"), render: ({ label }) => <strong>{label}</strong> },
    { id: "description", label: "Description", render: ({ description }) => description || "—" },
    { id: "order", label: "Ordre", compare: (a, b) => a.order - b.order, render: ({ order }) => order },
    { id: "status", label: "Statut", render: ({ active }) => <Badge variant={active ? "warning" : "default"}>{active ? "Actif" : "Inactif"}</Badge> },
  ];
  if (canEditReferences || canArchiveReferences) columns.push({
    id: "actions", label: "Actions", render: (entry) => <div className="ui-inline admin-reference-actions">
      {canEditReferences && <Button size="sm" variant="ghost" aria-label={"Modifier " + entry.label} onClick={() => open({ kind: "edit", entry })}>Modifier</Button>}
      {canArchiveReferences && <Button size="sm" variant="outline" aria-label={(entry.active ? "Désactiver " : "Activer ") + entry.label}
        onClick={() => open({ kind: "status", entry })}>{entry.active ? "Désactiver" : "Activer"}</Button>}
    </div>,
  });

  return <div className="ui-dashboard">
    <PageHeader title="Référentiels" description="Gérez les nomenclatures et listes de valeurs partagées par les modules du portail."
      action={canCreateReferences && <Button variant="secondary" onClick={() => open({ kind: "create" })}>
        <Plus size={18} aria-hidden="true" /> Ajouter une entrée
      </Button>} />
    {notice && <Alert tone="success">{notice}</Alert>}
    <section className="ui-metrics admin-reference-metrics" aria-label="Indicateurs des référentiels">
      <Metric label="Référentiels" value={String(categories.length)} icon={Database} />
      <Metric label="Entrées actives" value={activeCount + " / " + entries.length} icon={CheckCircle2} tone="warning" />
      <Metric label="Dernière mise à jour" value={lastChange ? dateTime.format(new Date(lastChange)) : "Données initiales"} icon={History} tone="coral" />
    </section>
    <Card className="ui-panel admin-reference-directory">
      <div className="ui-inline" role="group" aria-label="Choisir un référentiel">
        {categories.map(({ id, label }) => <Button key={id} size="sm"
          variant={category === id ? "primary" : "outline"} aria-pressed={category === id}
          onClick={() => { setCategory(id); setQuery(""); setNotice(""); }}>{label}</Button>)}
      </div>
      <div className="admin-reference-search">
        <SearchInput label="Filtrer les entrées" placeholder="Code, libellé ou description…" value={query} onChange={(event) => setQuery(event.target.value)} />
        <small className="ui-muted" role="status">{matches.length} sur {categoryEntries.length} entrées</small>
      </div>
      {matches.length ? <DataTable key={category + ":" + query} rows={matches} columns={columns} caption={"Entrées du référentiel " + selected?.label}
        rowKey={({ code }) => code} pageSize={8} /> : <EmptyState title="Aucune entrée trouvée" description="Modifiez le filtre ou sélectionnez un autre référentiel." />}
    </Card>
    <Dialog title={(action?.kind === "edit" ? "Modifier une entrée" : "Ajouter une entrée") + " · " + selected?.label}
      open={action?.kind === "create" || action?.kind === "edit"} onClose={close}>
      {action && action.kind !== "status" && <ReferenceForm entry={action.kind === "edit" ? action.entry : undefined}
        nextOrder={nextOrder} pending={mutation.isPending} error={mutation.error?.message} onCancel={close}
        onSubmit={(input) => mutation.mutate(input)} />}
    </Dialog>
    <Dialog title={statusTarget?.active ? "Désactiver cette entrée ?" : "Activer cette entrée ?"} open={Boolean(statusTarget)} onClose={close}>
      {statusTarget && <div className="ui-stack">
        <p><strong>{statusTarget.label}</strong> ({statusTarget.code})</p>
        <p>{statusTarget.active ? "L’entrée reste disponible dans ce référentiel avec le statut inactif." : "L’entrée sera à nouveau active dans ce référentiel."}</p>
        {mutation.error && <Alert tone="danger">{mutation.error.message}</Alert>}
        <div className="ui-dialog-actions">
          <Button variant="outline" disabled={mutation.isPending} onClick={close}>Annuler</Button>
          <Button variant={statusTarget.active ? "danger" : "secondary"} isLoading={mutation.isPending} onClick={() => mutation.mutate(undefined)}>
            {statusTarget.active ? "Confirmer la désactivation" : "Confirmer l’activation"}
          </Button>
        </div>
      </div>}
    </Dialog>
  </div>;
}
