import { useState, type ReactNode } from "react";
import { Alert, Button, Dialog, Input, Toggle } from "@university/ui";
import type { NamedUnit } from "@university/mocks/academic-structure/structureModels";

export const field = (data: FormData, name: string) => String(data.get(name) ?? "");

export function StructureEditor({ title, unit, allowArchive = true, children, onClose, onSave }: {
  title: string;
  unit?: Pick<NamedUnit, "id" | "label" | "archived">;
  allowArchive?: boolean;
  children?: ReactNode;
  onClose: () => void;
  onSave: (data: FormData) => void;
}) {
  const [error, setError] = useState("");
  return <Dialog title={title} open onClose={onClose}>
    <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      try { onSave(new FormData(event.currentTarget)); } catch (failure) { setError((failure as Error).message); }
    }}>
      <div className="admin-settings-fields">
        <Input label="Code" name="code" defaultValue={unit?.id} disabled={Boolean(unit)} required maxLength={20} />
        <Input label="Intitulé" name="label" defaultValue={unit?.label} required maxLength={120} />
      </div>
      {children}
      {unit && allowArchive && <Toggle name="archived" defaultChecked={unit.archived}>Archivé</Toggle>}
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions">
        <Button variant="outline" onClick={onClose}>Annuler</Button>
        <Button variant="primary" type="submit">Enregistrer</Button>
      </div>
    </form>
  </Dialog>;
}
