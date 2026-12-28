import type { TextareaHTMLAttributes } from "react";
import { cn } from "@university/utils";
import { Field, type FieldProps } from "./Field";

export function Textarea({ id, label, error, helperText, className, "aria-describedby": describedBy, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldProps) {
  return <Field {...{ id, label, error, helperText, describedBy }}>
    {(field) => <textarea {...props} {...field} className={cn("ui-control", className)} />}
  </Field>;
}
