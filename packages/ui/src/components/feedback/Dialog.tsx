import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "../actions/Button";

export function Dialog({ open, title, children, onClose, className }: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // React ne transmet pas « autofocus » : sans cela, le navigateur vise le bouton de fermeture.
      dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} className={className ? "ui-dialog " + className : "ui-dialog"} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="ui-dialog-heading">
        <h2 id={titleId}>{title}</h2>
        <Button variant="ghost" className="ui-icon-button" aria-label="Fermer" onClick={onClose}><X aria-hidden="true" /></Button>
      </div>
      {children}
    </dialog>
  );
}
