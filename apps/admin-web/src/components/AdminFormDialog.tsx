import { useState, type ReactNode } from "react";
import { Alert, Button, Dialog } from "@university/ui";

export function AdminFormDialog({ title, children, onClose, onSave, submit = "Enregistrer" }: {
  title: string; children: ReactNode; onClose: () => void; onSave: (data: FormData) => void; submit?: string;
}) {
  const [error, setError] = useState("");
  return <Dialog title={title} open onClose={onClose}>
    <form className="ui-form" onSubmit={(event) => {
      event.preventDefault();
      try {
        onSave(new FormData(event.currentTarget));
        onClose();
      } catch (failure) { setError((failure as Error).message); }
    }}>
      {children}
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={onClose}>Annuler</Button><Button type="submit">{submit}</Button></div>
    </form>
  </Dialog>;
}
