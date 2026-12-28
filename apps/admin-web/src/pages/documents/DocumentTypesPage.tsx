import { useState } from "react";
import { Alert, Badge, Breadcrumb, Button, DataTable, Input, PageHeader, Panel, Select, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { DocumentNavigation } from "../../features/documents/DocumentNavigation";
import { documentCategories, documentFormats, type DocumentFormat, type DocumentType } from "@university/mocks/documents/documentModels";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";
import { useAdmin } from "../../layouts/AdminLayout";

type Action = "new" | { kind: "edit" | "toggle"; type: DocumentType };

export function DocumentTypesPage() {
  const { profile, canConfigureDocuments } = useAdmin();
  const [action, setAction] = useState<Action>();
  const [message, setMessage] = useState("");
  const previous = typeof action === "object" ? action.type : undefined;
  const columns: Column<DocumentType>[] = [
    { id: "type", label: "Type", render: (row) => <div className="ui-item-copy"><strong>{row.name}</strong><small>{row.code} · {documentCategories[row.category]}</small></div> },
    { id: "formats", label: "Formats et taille", render: (row) => row.formats.map((item) => documentFormats[item]).join(", ") + " · " + row.maxKiB + " Kio" },
    { id: "controls", label: "Règles", render: (row) => <div className="ui-inline">
      {row.requiresValidation && <Badge>Validation</Badge>}{row.requiresExpiry && <Badge>Expiration</Badge>}
      {row.confidential && <Badge>Confidentiel</Badge>}{row.official && <Badge>Officiel</Badge>}
      {row.generationOnly && <Badge>Génération métier</Badge>}
    </div> },
    { id: "status", label: "Statut", render: ({ active }) => <Badge variant={active ? "success" : "default"}>{active ? "Actif" : "Inactif"}</Badge> },
  ];
  if (canConfigureDocuments) columns.push({ id: "actions", label: "Actions", render: (type) => <div className="ui-inline">
    <Button size="sm" variant="outline" onClick={() => setAction({ kind: "edit", type })}>Modifier</Button>
    <Button size="sm" variant="ghost" onClick={() => setAction({ kind: "toggle", type })}>{type.active ? "Désactiver" : "Réactiver"}</Button>
  </div> });
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Documents", to: "/documents" }, { label: "Types de documents" }]} />
    <PageHeader title="Types de documents" description="Configurez les formats et le traitement attendu pour chaque type de pièce."
      action={canConfigureDocuments && <Button onClick={() => setAction("new")}>Nouveau type de document</Button>} />
    <DocumentNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Référentiel documentaire">
      <DataTable caption="Types de documents" rows={mockDocuments.types()} columns={columns} rowKey={({ id }) => id} />
    </Panel>
    {(action === "new" || (typeof action === "object" && action.kind === "edit")) &&
      <AdminFormDialog title={previous ? "Modifier le type" : "Nouveau type de document"} onClose={() => setAction(undefined)} onSave={(form) => {
        mockDocuments.saveType({ code: field(form, "code"), name: field(form, "name"), category: field(form, "category") as DocumentType["category"],
          formats: form.getAll("format").map(String) as DocumentFormat[], maxKiB: Number(field(form, "max")),
          requiresValidation: form.has("validation"), requiresExpiry: form.has("expiry"), confidential: form.has("confidential"), official: form.has("official"),
        }, profile.id, previous);
        setMessage("Type enregistré.");
      }}>
        {!previous && <Input label="Code" name="code" maxLength={24} required />}
        <Input label="Libellé" name="name" defaultValue={previous?.name} maxLength={100} required />
        <Select label="Catégorie" name="category" defaultValue={previous?.category ?? "administrative"}>
          {Object.entries(documentCategories).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </Select>
        <Input label="Taille maximale en Kio" name="max" type="number" min={1} max={10240} defaultValue={previous?.maxKiB ?? 2048} required />
        <fieldset className="ui-stack"><legend>Formats acceptés</legend>
          {Object.entries(documentFormats).map(([value, label]) => <label className="ui-inline" key={value}>
            <input type="checkbox" name="format" value={value} defaultChecked={previous ? previous.formats.includes(value as DocumentFormat) : value === "application/pdf"} />{label}
          </label>)}
        </fieldset>
        <fieldset className="ui-stack"><legend>Règles de traitement</legend>
          <label className="ui-inline"><input type="checkbox" name="validation" defaultChecked={previous?.requiresValidation ?? true} />Vérification obligatoire</label>
          <label className="ui-inline"><input type="checkbox" name="expiry" defaultChecked={previous?.requiresExpiry} />Date d’expiration obligatoire</label>
          <label className="ui-inline"><input type="checkbox" name="confidential" defaultChecked={previous?.confidential} />Accès confidentiel</label>
          <label className="ui-inline"><input type="checkbox" name="official" defaultChecked={previous?.official} />Document officiel</label>
        </fieldset>
      </AdminFormDialog>}
    {typeof action === "object" && action.kind === "toggle" && <AdminFormDialog title={action.type.active ? "Désactiver le type" : "Réactiver le type"}
      submit="Confirmer" onClose={() => setAction(undefined)} onSave={() => {
        mockDocuments.setTypeActive(action.type.id, action.type.revision, !action.type.active, profile.id);
        setMessage("Statut du type mis à jour.");
      }}>
      <p>{action.type.name} · Les fichiers déjà déposés restent consultables selon leurs droits d’accès.</p>
    </AdminFormDialog>}
  </div>;
}
