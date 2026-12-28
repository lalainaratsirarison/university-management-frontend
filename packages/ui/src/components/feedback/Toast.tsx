import { X } from "lucide-react";
import { Button } from "../actions/Button";
import { Alert } from "./Alert";

export function Toast({ onDismiss, ...props }: Parameters<typeof Alert>[0] & { onDismiss: () => void }) {
  return <div className="ui-toast">
    <Alert {...props} />
    <Button variant="ghost" aria-label="Fermer la notification" onClick={onDismiss}><X size={18} aria-hidden="true" /></Button>
  </div>;
}
