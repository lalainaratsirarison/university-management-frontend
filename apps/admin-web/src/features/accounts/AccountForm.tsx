import type { FormEvent, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Input, Select, Toggle } from "@university/ui";
import { accountStatuses, departments, isAccountStatus, type AccountDetails } from "@university/mocks/accounts/models";

export function AccountForm({ defaults, pending, error, submitLabel, cancelTo, lockStatus, extra, onSubmit }: {
  defaults: AccountDetails;
  pending: boolean;
  error: string | undefined;
  submitLabel: string;
  cancelTo: string;
  lockStatus?: boolean;
  extra?: ReactNode;
  onSubmit: (details: AccountDetails, fields: FormData) => void;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const status = String(fields.get("status") ?? "");
    onSubmit({
      firstName: String(fields.get("firstName") ?? ""),
      lastName: String(fields.get("lastName") ?? ""),
      email: String(fields.get("email") ?? ""),
      phone: String(fields.get("phone") ?? ""),
      department: String(fields.get("department") ?? ""),
      status: isAccountStatus(status) ? status : defaults.status,
      twoFactor: fields.has("twoFactor"),
    }, fields);
  }

  return <form className="ui-form admin-account-form" onSubmit={submit}>
    <fieldset disabled={pending}>
      <legend>Identité et coordonnées</legend>
      <div className="admin-form-grid">
        <Input label="Prénom" name="firstName" autoComplete="given-name" defaultValue={defaults.firstName} required maxLength={80} />
        <Input label="Nom" name="lastName" autoComplete="family-name" defaultValue={defaults.lastName} required maxLength={80} />
        <Input label="Email universitaire" name="email" type="email" autoComplete="email" defaultValue={defaults.email} required maxLength={160} />
        <Input label="Téléphone" name="phone" type="tel" autoComplete="tel" defaultValue={defaults.phone} maxLength={32} />
      </div>
      <h3 className="admin-form-section">Affectation et statut</h3>
      <div className="admin-form-grid">
        <Select label="Département ou faculté" name="department" defaultValue={defaults.department} required>
          <option value="" disabled>Choisir une affectation</option>
          {departments.map((department) => <option key={department}>{department}</option>)}
        </Select>
        <Select label="Statut du compte" name="status" defaultValue={defaults.status} disabled={lockStatus}
          helperText={lockStatus ? "Votre compte conserve son statut pendant cette session." : undefined}>
          {Object.entries(accountStatuses).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
        </Select>
      </div>
      <div className="admin-form-options">
        <Toggle name="twoFactor" defaultChecked={defaults.twoFactor}>Authentification à deux facteurs simulée</Toggle>
        {extra}
      </div>
    </fieldset>
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions">
      {pending ? <Button variant="outline" disabled>Annuler</Button> :
        <Link to={cancelTo} className="ui-button ui-button--outline">Annuler</Link>}
      <Button variant="secondary" type="submit" isLoading={pending}>{submitLabel}</Button>
    </div>
  </form>;
}
