import type { InputHTMLAttributes } from "react";

export function Toggle({ children, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <label className="ui-toggle">
    <input {...props} type="checkbox" role="switch" />
    <span>{children}</span>
  </label>;
}
