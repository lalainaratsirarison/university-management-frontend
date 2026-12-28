import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Input, Textarea, Toggle } from "@university/ui";
import type { NewRole, PortalRole } from "@university/mocks/roles/models";

export function RoleForm({ role, pending, error, onSubmit }: {
  role?: PortalRole;
  pending: boolean;
  error?: string;
  onSubmit: (input: NewRole) => void;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    onSubmit({
      code: role?.code ?? String(fields.get("code") ?? ""),
      label: String(fields.get("label") ?? ""),
      description: String(fields.get("description") ?? ""),
      active: fields.has("active"),
    });
  }

  return <form className="ui-form" onSubmit={submit}>
    <fieldset className="admin-role-form-fields" disabled={pending}>
      <div className="admin-form-grid">
        <Input label="Nom du rôle" name="label" defaultValue={role?.label} required maxLength={64} />
        <Input label="Code du rôle" name="code" defaultValue={role?.code} readOnly={Boolean(role)} required
          maxLength={32} pattern="[A-Za-z][A-Za-z0-9_]{1,31}" placeholder="Ex. BIBLIOTHEQUE"
          helperText={role ? "Le code conserve le lien avec les comptes." : "Lettres, chiffres et tirets bas. Commencez par une lettre."} />
      </div>
      <Textarea label="Description" name="description" defaultValue={role?.description} maxLength={250} />
      <div className="admin-form-options">
        <Toggle name="active" defaultChecked={role?.active ?? true}>Rôle actif</Toggle>
        <small className="ui-muted">La désactivation conserve les attributions existantes et retire les accès simulés.</small>
      </div>
    </fieldset>
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      {pending ? <Button variant="outline" disabled>Retour aux rôles</Button> :
        <Link to="/roles" className="ui-button ui-button--outline">Retour aux rôles</Link>}
      <Button variant="secondary" type="submit" isLoading={pending}>
        {role ? "Enregistrer le rôle" : "Créer le rôle"}
      </Button>
    </div>
  </form>;
}
