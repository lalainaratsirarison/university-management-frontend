import { Alert, Button, Input, Textarea } from "@university/ui";
import type { ReferenceEntry, ReferenceFields } from "@university/mocks/references/mockReferences";

export function ReferenceForm({ entry, nextOrder, pending, error, onCancel, onSubmit }: {
  entry?: ReferenceEntry;
  nextOrder: number;
  pending: boolean;
  error?: string;
  onCancel: () => void;
  onSubmit: (input: ReferenceFields) => void;
}) {
  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    onSubmit({
      code: String(fields.get("code") ?? ""),
      label: String(fields.get("label") ?? ""),
      description: String(fields.get("description") ?? ""),
      order: Number(fields.get("order")),
    });
  }}>
    <div className="admin-settings-fields">
      <Input name="code" label="Code" defaultValue={entry?.code} maxLength={32} readOnly={Boolean(entry)} disabled={pending} required />
      <Input name="order" label="Ordre" type="number" defaultValue={entry?.order ?? nextOrder} min={0} max={9999} disabled={pending} required />
    </div>
    <Input name="label" label="Libellé" defaultValue={entry?.label} maxLength={80} disabled={pending} required />
    <Textarea name="description" label="Description" defaultValue={entry?.description} maxLength={240} disabled={pending} rows={3} />
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Button variant="outline" onClick={onCancel} disabled={pending}>Annuler</Button>
      <Button type="submit" variant="secondary" isLoading={pending}>{entry ? "Enregistrer" : "Ajouter l’entrée"}</Button>
    </div>
  </form>;
}
