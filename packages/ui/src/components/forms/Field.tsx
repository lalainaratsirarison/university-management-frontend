import { useId, type ReactNode } from "react";

export interface FieldProps {
  label?: ReactNode;
  error?: string;
  helperText?: string;
}
interface FieldIdentity {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}
export function Field({ id, label, error, helperText, describedBy, children }: FieldProps & {
  id?: string;
  describedBy?: string;
  children: (identity: FieldIdentity) => ReactNode;
}) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const note = error || helperText;
  const noteId = note ? controlId + "-note" : undefined;
  return (
    <div className="ui-field">
      {label && <label htmlFor={controlId}>{label}</label>}
      {children({
        id: controlId,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": [describedBy, noteId].filter(Boolean).join(" ") || undefined,
      })}
      {note && <small id={noteId} className={error ? "ui-field-error" : "ui-muted"}>{note}</small>}
    </div>
  );
}
