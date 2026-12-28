import type { InputHTMLAttributes } from "react";
import { UploadCloud } from "lucide-react";
import { Field, type FieldProps } from "./Field";

export function FileInput({ id, label, error, helperText, ...props }: FieldProps
  & Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue">) {
  return <Field {...{ id, label, error, helperText }} describedBy={props["aria-describedby"]}>
    {(field) => <div className="ui-file">
      <UploadCloud size={21} aria-hidden="true" />
      <input {...props} {...field} type="file" />
    </div>}
  </Field>;
}
