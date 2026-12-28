import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, PageHeader, Panel, Select, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { DocumentNavigation } from "../../features/documents/DocumentNavigation";
import { DocumentTemplateEditor } from "../../features/documents/DocumentTemplateEditor";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";
import { generatedKinds, type DocumentTemplate } from "@university/mocks/documents/templateModels";
import { useAdmin } from "../../layouts/AdminLayout";

type Action = "new" | { kind: "edit" | "revise" | "activate"; template: DocumentTemplate };
const statuses = { active: "Actif", draft: "Brouillon", archived: "Archivé" } as const;

export function DocumentTemplatesPage() {
  const { profile, canConfigureDocuments, canGenerateDocuments } = useAdmin();
  const [action, setAction] = useState<Action>();
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("");
  const data = mockDocuments.templates();
  const rows = data.filter(({ kind }) => !filter || kind === filter)
    .sort((a, b) => a.name.localeCompare(b.name, "fr") || b.version - a.version);
  const columns: Column<DocumentTemplate>[] = [
    { id: "name", label: "Modèle", render: (row) => <div className="ui-item-copy"><strong>{row.name}</strong><small>{row.code} · V{row.version}</small></div> },
    { id: "kind", label: "Document", render: (row) => generatedKinds[row.kind] },
    { id: "heading", label: "Titre sur le PDF", render: ({ heading }) => heading },
    { id: "status", label: "Statut", render: (row) => <Badge variant={row.status === "active" ? "success" : "default"}>{statuses[row.status]}</Badge> },
  ];
  if (canConfigureDocuments || canGenerateDocuments) columns.push({ id: "actions", label: "Actions", render: (template) => <div className="ui-inline">
    {canConfigureDocuments && template.status === "draft" && <>
      <Button size="sm" variant="outline" onClick={() => setAction({ kind: "edit", template })}>Modifier</Button>
      <Button size="sm" onClick={() => setAction({ kind: "activate", template })}>Activer</Button>
    </>}
    {canConfigureDocuments && template.status !== "draft" && !data.some((item) => item.code === template.code && item.version > template.version) &&
      <Button size="sm" variant="outline" onClick={() => setAction({ kind: "revise", template })}>Nouvelle version</Button>}
    {canGenerateDocuments && template.status === "active" && <Link className="ui-button ui-button--outline ui-button--sm"
      to={"/documents/generation?type=" + template.kind}>Utiliser le modèle</Link>}
  </div> });
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Documents", to: "/documents" }, { label: "Modèles" }]} />
    <PageHeader title="Modèles documentaires" description="Versionnez les titres et les textes qui encadrent les données métier dans les PDF."
      action={canConfigureDocuments && <Button onClick={() => setAction("new")}>Nouveau modèle</Button>} />
    <DocumentNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Modèles et versions">
      <Select label="Document produit" value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="">Tous les documents</option>{Object.entries(generatedKinds).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </Select>
      <DataTable key={filter} caption="Modèles documentaires" columns={columns} rows={rows} rowKey={({ id }) => id} />
    </Panel>
    {action && (action === "new" || action.kind !== "activate") && <DocumentTemplateEditor
      current={action !== "new" && action.kind === "edit" ? action.template : undefined}
      base={action !== "new" && action.kind === "revise" ? action.template : undefined}
      actorId={profile.id} onClose={() => setAction(undefined)} onSave={() => setMessage("Brouillon du modèle enregistré.")} />}
    {action && action !== "new" && action.kind === "activate" && <AdminFormDialog title="Activer le modèle" submit="Confirmer"
      onClose={() => setAction(undefined)} onSave={() => {
        mockDocuments.activateTemplate(action.template.id, action.template.revision, profile.id);
        setMessage("Modèle activé.");
      }}>
      <p>La version V{action.template.version} sera utilisée pour les prochaines générations de ce document.</p>
    </AdminFormDialog>}
  </div>;
}
