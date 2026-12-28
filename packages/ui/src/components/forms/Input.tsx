import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@university/utils";
import { Field, type FieldProps } from "./Field";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, "aria-describedby": describedBy, ...props }, ref) => (
    <Field id={id} label={label} error={error} helperText={helperText} describedBy={describedBy}>
      {(field) => <input {...props} {...field} ref={ref} className={cn("ui-control", className)} />}
    </Field>
  )
);
Input.displayName = "Input";
