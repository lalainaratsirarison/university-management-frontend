import { useState } from "react";
import { Alert, Button, Input, Select, Toggle } from "@university/ui";
import { defaultMask, formatNumber, resetPolicies, type NumberSequence, type ResetPolicy, type SequenceFields } from "@university/mocks/numbering/mockNumbering";

const emptySequence: SequenceFields = { label: "", prefix: "", mask: defaultMask, resetPolicy: "yearly", active: true };

export function SequenceForm({ sequence, pending, error, onClose, onSubmit }: {
  sequence?: NumberSequence;
  pending: boolean;
  error?: string;
  onClose: () => void;
  onSubmit: (fields: SequenceFields) => void;
}) {
  const [draft, setDraft] = useState<SequenceFields>(sequence ?? emptySequence);
  const preview = formatNumber(draft.mask, draft.prefix.trim().toUpperCase() || "DOC", 1);

  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    if (!pending) onSubmit(draft);
  }}>
    <Input label="Nom de la séquence" value={draft.label} required maxLength={80} disabled={pending}
      onChange={(event) => setDraft({ ...draft, label: event.target.value })} />
    <div className="admin-settings-fields">
      <Input label="Préfixe" value={draft.prefix} placeholder="DOC" maxLength={12} required disabled={pending}
        onChange={(event) => setDraft({ ...draft, prefix: event.target.value })} />
      <Select label="Réinitialisation" value={draft.resetPolicy} disabled={pending} onChange={(event) => {
        const resetPolicy = event.target.value as ResetPolicy;
        const mask = resetPolicy === "monthly" && draft.mask === defaultMask ? "{PREFIX}-{YYYY}{MM}-{0000}" : draft.mask;
        setDraft({ ...draft, resetPolicy, mask });
      }}>
        {Object.entries(resetPolicies).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
    </div>
    <Input label="Format du numéro" value={draft.mask} maxLength={60} required disabled={pending}
      helperText="Utilisez {PREFIX}, {YYYY} pour l’année, {MM} pour le mois et {0000} pour un compteur sur au moins quatre chiffres."
      onChange={(event) => setDraft({ ...draft, mask: event.target.value })} />
    <p className="ui-inline">Exemple avec le compteur à 1 <code className="admin-number-preview">{preview}</code></p>
    <Toggle checked={draft.active} disabled={pending} onChange={(event) => setDraft({ ...draft, active: event.target.checked })}>Séquence active</Toggle>
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Button variant="outline" onClick={onClose} disabled={pending}>Annuler</Button>
      <Button type="submit" variant="secondary" isLoading={pending}>{sequence ? "Enregistrer la séquence" : "Créer la séquence"}</Button>
    </div>
  </form>;
}
