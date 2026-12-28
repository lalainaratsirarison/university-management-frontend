import { useState } from "react";
import { Alert, Badge, Breadcrumb, Button, DataTable, Input, PageHeader, Panel, SearchInput, Select, Textarea, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { feeCategories, type FeeType } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function FeeTypesPage() {
  const { profile, canConfigureFinance } = useAdmin();
  const [action, setAction] = useState<"new" | { kind: "edit" | "archive"; fee: FeeType }>();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const rows = mockFinance.list().feeTypes.filter(({ label, code }) => normalizeSearch(label + " " + code).includes(normalizeSearch(query)));
  const columns: Column<FeeType>[] = [
    { id: "fee", label: "Type de frais", render: ({ label, code }) => <div className="ui-item-copy"><strong>{label}</strong><small>{code}</small></div> },
    { id: "category", label: "Catégorie", render: ({ category }) => feeCategories[category] },
    { id: "description", label: "Description", render: ({ description }) => description || "—" },
    { id: "status", label: "Statut", render: ({ archived }) => <Badge variant={archived ? "default" : "success"}>{archived ? "Archivé" : "Actif"}</Badge> },
  ];
  if (canConfigureFinance) columns.push({ id: "action", label: "Actions", render: (fee) => <div className="ui-inline">
    <Button size="sm" variant="outline" aria-label={"Modifier " + fee.label} onClick={() => setAction({ kind: "edit", fee })}>Modifier</Button>
    <Button size="sm" variant="ghost" onClick={() => setAction({ kind: "archive", fee })}>{fee.archived ? "Réactiver" : "Archiver"}</Button>
  </div> });
  const selected = action && action !== "new" ? action.fee : undefined;
  const archiving = action && action !== "new" && action.kind === "archive";
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Types de frais" }]} />
    <PageHeader title="Types de frais" description="Configurez les catégories de frais utilisées dans les tarifs et les charges étudiantes."
      action={canConfigureFinance && <Button onClick={() => setAction("new")}>Nouveau type de frais</Button>} />
    <FinanceNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Catalogue des frais">
      <SearchInput label="Rechercher un type de frais" value={query} onChange={(event) => setQuery(event.target.value)} />
      <DataTable key={query} columns={columns} caption="Types de frais" rows={rows} rowKey={({ id }) => id} />
    </Panel>
    {action && !archiving && <AdminFormDialog title={selected ? "Modifier le type de frais" : "Nouveau type de frais"}
      onClose={() => setAction(undefined)} onSave={(form) => {
        mockFinance.saveFee({ code: field(form, "code"), label: field(form, "label"), description: field(form, "description"),
          category: field(form, "category") as FeeType["category"] }, profile.id, selected);
        setMessage("Type de frais enregistré.");
      }}>
      {!selected && <Input label="Code" name="code" required maxLength={24} />}
      <Input label="Libellé" name="label" required maxLength={120} defaultValue={selected?.label} />
      <Select label="Catégorie" name="category" defaultValue={selected?.category}>
        {Object.entries(feeCategories).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
      </Select>
      <Textarea label="Description" name="description" maxLength={400} defaultValue={selected?.description} />
    </AdminFormDialog>}
    {archiving && selected && <AdminFormDialog title={(selected.archived ? "Réactiver " : "Archiver ") + selected.label} submit="Confirmer"
      onClose={() => setAction(undefined)} onSave={() => {
        mockFinance.archiveFee(selected.id, selected.revision, !selected.archived, profile.id);
        setMessage(selected.archived ? "Type de frais réactivé." : "Type de frais archivé.");
      }}>
      <p>{selected.archived ? "Ce type de frais redeviendra disponible pour les tarifs." : "Les charges existantes conserveront leur type de frais. Les nouvelles émissions seront bloquées."}</p>
    </AdminFormDialog>}
  </div>;
}
