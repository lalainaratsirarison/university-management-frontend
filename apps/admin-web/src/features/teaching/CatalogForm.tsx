import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Input, Toggle } from "@university/ui";
import type { NamedUnit } from "@university/mocks/academic-structure/structureModels";

export function CatalogForm({ entry, onSave, back, action, children }: {
  entry?: NamedUnit;
  onSave: (data: FormData) => void;
  back: string;
  action: string;
  children: ReactNode;
}) {
  const [error, setError] = useState("");
  return <form className="ui-form" onSubmit={(event) => {
    event.preventDefault();
    try { onSave(new FormData(event.currentTarget)); } catch (failure) { setError((failure as Error).message); }
  }}>
    <div className="admin-settings-fields">
      <Input name="code" label="Code" defaultValue={entry?.id} disabled={Boolean(entry)} required maxLength={20} />
      <Input name="label" label="Intitulé" defaultValue={entry?.label} required maxLength={120} />
    </div>
    {children}
    {entry && <Toggle name="archived" defaultChecked={entry.archived}>Archiver</Toggle>}
    {error && <Alert tone="danger">{error}</Alert>}
    <div className="ui-dialog-actions"><Link to={back} className="ui-button ui-button--outline">Annuler</Link>
      <Button type="submit">{action}</Button></div>
  </form>;
}
