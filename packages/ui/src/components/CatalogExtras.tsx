/** Composants complémentaires extraits du catalogue Stitch. */
import type { ReactNode } from "react";
import { useState } from "react";
import { cn } from "@university/utils";

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span role="tooltip" className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 font-label-sm text-label-sm text-on-primary opacity-0 transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </span>
  );
}

export function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl bg-surface-container-lowest p-4 ambient-shadow">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 font-label-lg text-label-lg text-on-surface">
        {title}
        <span className="material-symbols-outlined" aria-hidden="true">{open ? "expand_less" : "expand_more"}</span>
      </button>
      {open ? <div className="mt-3 font-body-md text-body-md text-on-surface-variant">{children}</div> : null}
    </div>
  );
}

export function RadioGroup<T extends string>({ options, value, onChange, label }: {
  options: T[];
  value?: T;
  onChange?: (value: T) => void;
  label?: string;
}) {
  return (
    <fieldset className="flex flex-wrap gap-4">
      {label ? <legend className="mb-2 font-label-sm text-label-sm text-on-surface-variant">{label}</legend> : null}
      {options.map((option) => (
        <label key={option} className="inline-flex items-center gap-2 font-body-md text-body-md text-on-surface">
          <input type="radio" name={label} value={option} checked={value === option} onChange={() => onChange?.(option)} className="h-4 w-4 accent-secondary-container" />
          {option}
        </label>
      ))}
    </fieldset>
  );
}

export function CheckboxGroup<T extends string>({ options, selected, onChange, label }: {
  options: T[];
  selected: T[];
  onChange?: (values: T[]) => void;
  label?: string;
}) {
  return (
    <fieldset className="flex flex-wrap gap-4">
      {label ? <legend className="mb-2 font-label-sm text-label-sm text-on-surface-variant">{label}</legend> : null}
      {options.map((option) => (
        <label key={option} className="inline-flex items-center gap-2 font-body-md text-body-md text-on-surface">
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => onChange?.(selected.includes(option) ? selected.filter((v) => v !== option) : [...selected, option])}
            className="h-4 w-4 rounded-sm accent-secondary-container"
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}

export function ProgressBar({ label, value, tone = "coral" }: { label: string; value: number; tone?: "coral" | "gold" }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
        <span>{label}</span><span>{value}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container">
        <div className={cn("h-full rounded-full", tone === "coral" ? "bg-secondary-container" : "bg-tertiary-fixed-dim")} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
    </div>
  );
}

export function StepProgress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-3">
      {steps.map((step, index) => (
        <li key={step} className={cn("flex items-center gap-2 rounded-full px-3 py-1.5 font-label-sm text-label-sm", index <= current ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface-variant")}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-on-primary/10">{index + 1}</span>
          {step}
        </li>
      ))}
    </ol>
  );
}

export function MiniChart({ values, label }: { values: number[]; label?: string }) {
  const max = Math.max(...values, 1);
  const points = values.map((v, i) => `${(i / Math.max(values.length - 1, 1)) * 100},${40 - (v / max) * 36}`).join(" ");
  return (
    <div className="rounded-2xl bg-surface-container-lowest p-4 ambient-shadow">
      {label ? <p className="mb-2 font-label-sm text-label-sm text-on-surface-variant">{label}</p> : null}
      <svg viewBox="0 0 100 40" className="h-16 w-full" preserveAspectRatio="none" role="img" aria-label={label ?? "Graphique"}>
        <polyline points={points} fill="none" stroke="var(--color-secondary-container)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
