import { Alert, Button, Input, Select, Textarea, Toggle } from "@university/ui";
import { audiences, environments, type FeatureFlag, type FlagAudience, type FlagEnvironment, type FlagFields } from "@university/mocks/feature-flags/mockFeatureFlags";

export function FeatureFlagForm({ flag, pending, error, onClose, onSubmit }: {
  flag?: FeatureFlag;
  pending: boolean;
  error?: string;
  onClose: () => void;
  onSubmit: (fields: FlagFields) => void;
}) {
  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    onSubmit({
      name: String(fields.get("name") ?? ""),
      key: String(fields.get("key") ?? ""),
      description: String(fields.get("description") ?? ""),
      environment: flag?.environment ?? fields.get("environment") as FlagEnvironment,
      audience: fields.get("audience") as FlagAudience,
      enabled: fields.has("enabled"),
    });
  }}>
    <Input name="name" label="Nom de la fonctionnalité" defaultValue={flag?.name} disabled={pending} required maxLength={80} />
    <Input name="key" label="Clé technique" defaultValue={flag?.key} readOnly={Boolean(flag)} disabled={pending} required maxLength={64}
      placeholder="notification.sms" />
    <Textarea name="description" label="Description" defaultValue={flag?.description} disabled={pending} rows={3} maxLength={240} />
    <div className="admin-settings-fields">
      <Select name="environment" label="Environnement" defaultValue={flag?.environment ?? "staging"} disabled={pending || Boolean(flag)}>
        {Object.entries(environments).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Select name="audience" label="Cible" defaultValue={flag?.audience ?? "all"} disabled={pending}>
        {Object.entries(audiences).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
    </div>
    {!flag && <Toggle name="enabled" disabled={pending}>Activer dès la création</Toggle>}
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      <Button variant="outline" onClick={onClose} disabled={pending}>Annuler</Button>
      <Button type="submit" variant="secondary" isLoading={pending}>{flag ? "Enregistrer le flag" : "Créer le flag"}</Button>
    </div>
  </form>;
}
