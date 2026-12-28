import type { InputHTMLAttributes } from "react";
import { Field } from "./Field";

export function RangeInput({ label, id, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string }) {
  return <Field id={id} label={label} describedBy={props["aria-describedby"]}>
    {(field) => <input {...props} {...field} className="ui-range" type="range" />}
  </Field>;
}
