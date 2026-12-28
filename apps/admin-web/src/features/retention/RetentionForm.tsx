import { useState } from "react";
import { Alert, Button, Input, Select, Textarea, Toggle } from "@university/ui";
import { retentionActions, retentionUnits, type RetentionAction, type RetentionFields, type RetentionRule, type RetentionUnit } from "@university/mocks/retention/mockRetention";

export function RetentionForm({ rule, pending, error, onClose, onSave }: {
  rule?: RetentionRule;
  pending: boolean;
  error?: string;
  onClose: () => void;
  onSave: (fields: RetentionFields) => void;
}) {
  const [action, setAction] = useState<RetentionAction>(rule?.action ?? "archive");

  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    onSave({
      resource: String(fields.get("resource") ?? ""), description: String(fields.get("description") ?? ""),
      duration: Number(fields.get("duration")), unit: fields.get("unit") as RetentionUnit, action, active: fields.has("active"),
    });
  }}>
    <Input name="resource" label="Type de données" defaultValue={rule?.resource} required maxLength={80} disabled={pending} />
    <Textarea name="description" label="Description" defaultValue={rule?.description} rows={2} maxLength={240} disabled={pending} />
    <div className="admin-settings-fields">
      <Input name="duration" label="Durée de conservation" type="number" min={1} defaultValue={rule?.duration ?? 1} required disabled={pending} />
      <Select name="unit" label="Unité de durée" defaultValue={rule?.unit ?? "year"} disabled={pending}>
        {Object.entries(retentionUnits).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </Select>
    </div>
    <Select label="Action à l’échéance" value={action} onChange={(event) => setAction(event.target.value as RetentionAction)}
      helperText={action === "delete" ? "Approbation obligatoire avant toute suppression." : undefined} disabled={pending}>
      {Object.entries(retentionActions).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </Select>
    <Toggle name="active" defaultChecked={rule?.active ?? true} disabled={pending}>Règle active</Toggle>
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Button variant="outline" disabled={pending} onClick={onClose}>Annuler</Button>
      <Button type="submit" variant="secondary" isLoading={pending}>{rule ? "Enregistrer la règle" : "Créer la règle"}</Button>
    </div>
  </form>;
}
