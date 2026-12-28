import type { SelectHTMLAttributes } from "react";
import { cn } from "@university/utils";
import { Field, type FieldProps } from "./Field";

export function Select({ id, label, error, helperText, className, "aria-describedby": describedBy, ...props }: SelectHTMLAttributes<HTMLSelectElement> & FieldProps) {
  return <Field {...{ id, label, error, helperText, describedBy }}>
    {(field) => <select {...props} {...field} className={cn("ui-control", className)} />}
  </Field>;
}
