import { Input, Select, Textarea } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../academic-structure/StructureEditor";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";
import { generatedKinds, templateFields, type DocumentTemplate, type GeneratedKind } from "@university/mocks/documents/templateModels";

export function DocumentTemplateEditor({ current, base, actorId, onClose, onSave }: {
  current?: DocumentTemplate; base?: DocumentTemplate; actorId: string; onClose: () => void; onSave: () => void;
}) {
  const previous = current ?? base;
  return <AdminFormDialog title={current ? "Modifier le brouillon du modèle" : base ? "Nouvelle version du modèle" : "Nouveau modèle"}
    onClose={onClose} onSave={(form) => {
      mockDocuments.saveTemplate({ code: field(form, "code"), kind: field(form, "kind") as GeneratedKind, name: field(form, "name"),
        heading: field(form, "heading"), introduction: field(form, "introduction"), closing: field(form, "closing") }, actorId, current, base);
      onSave();
    }}>
    {previous ? <p>{previous.code} · {generatedKinds[previous.kind]}</p> : <div className="admin-settings-fields">
      <Input label="Code" name="code" maxLength={32} required />
      <Select label="Document produit" name="kind">
        {Object.entries(generatedKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
    </div>}
    <Input label="Nom du modèle" name="name" defaultValue={previous?.name} required maxLength={100} />
    <Input label="Titre sur le PDF" name="heading" defaultValue={previous?.heading} required maxLength={140} />
    <p className="ui-muted">Champs personnalisables · {templateFields.join(" · ")}</p>
    <Textarea label="Introduction" name="introduction" defaultValue={previous?.introduction} maxLength={600} rows={3} />
    <Textarea label="Conclusion" name="closing" defaultValue={previous?.closing} maxLength={600} rows={3} />
  </AdminFormDialog>;
}
