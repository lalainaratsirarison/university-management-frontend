import { useId } from "react";

export function Progress({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const id = useId();
  return <div className="ui-progress"><label htmlFor={id}>{label}</label><progress id={id} value={value} max={max} /></div>;
}
