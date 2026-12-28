import { useState } from "react";
import { Alert, Button, Dialog, FileInput, Input, Textarea } from "@university/ui";
import { field } from "../academic-structure/StructureEditor";
import { documentFormats, type DocumentAccess, type DocumentRecord } from "@university/mocks/documents/documentModels";
import { mockDocuments } from "@university/mocks/documents/mockDocuments";

export function DocumentVersionDialog({ record, actorId, access, onSave, onClose }: {
  record: DocumentRecord; actorId: string; access: DocumentAccess; onSave: () => void; onClose: () => void;
}) {
  const type = mockDocuments.types().find(({ id, active }) => id === record.typeId && active);
  const [file, setFile] = useState<File>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  return <Dialog open title="Déposer une nouvelle version" onClose={() => { if (!saving) onClose(); }}>
    <form className="ui-form" onSubmit={async (event) => {
      event.preventDefault();
      if (!file || saving) return;
      const form = new FormData(event.currentTarget);
      setSaving(true); setError("");
      try {
        await mockDocuments.newVersion(record.id, record.revision, file, field(form, "expiry"), field(form, "reason"), actorId, access);
        onSave();
        onClose();
      } catch (failure) { setError((failure as Error).message); }
      finally { setSaving(false); }
    }}>
      <FileInput label="Nouveau fichier" accept={type?.formats.join(",")} onChange={(event) => setFile(event.target.files?.[0])} required disabled={!type || saving} />
      {type && <small>{type.formats.map((value) => documentFormats[value]).join(", ")} · {type.maxKiB} Kio maximum</small>}
      <Input label="Date d’expiration" name="expiry" type="date" defaultValue={record.versions[0].expiry} required={type?.requiresExpiry} />
      <Textarea label="Motif de la nouvelle version" name="reason" rows={3} maxLength={250} required />
      {!type && <Alert tone="info">Réactivez le type de document avant un nouveau dépôt.</Alert>}
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions">
        <Button variant="outline" disabled={saving} onClick={onClose}>Annuler</Button>
        <Button type="submit" isLoading={saving} disabled={!file || !type}>Déposer la version</Button>
      </div>
    </form>
  </Dialog>;
}
