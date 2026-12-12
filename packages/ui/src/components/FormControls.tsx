// Contrôles de formulaire extraits du catalogue Stitch (Campus Moderne).

import { type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes, useId } from "react";
import { cn } from "@university/utils";

const fieldClass =
  "w-full rounded-xl border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 font-body-md text-on-surface placeholder:text-outline focus:border-secondary-container focus:outline-none focus:ring-2 focus:ring-secondary-container/40";

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(fieldClass, className)} {...props}>{children}</select>;
}

export function Textarea({ className, rows = 4, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={rows} className={cn(fieldClass, "resize-none", className)} {...props} />;
}

export function Checkbox({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode }) {
  const id = useId();
  return (
    <label htmlFor={id} className={cn("inline-flex items-center gap-2 font-body-md text-on-surface", className)}>
      <input id={id} type="checkbox" className="h-4 w-4 rounded-sm accent-secondary-container" {...props} />
      {label}
    </label>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked?: boolean; onChange?: (checked: boolean) => void }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 font-body-md text-on-surface">
      <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-surface-container transition-colors">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          aria-label={label}
        />
        <span className="h-5 w-5 rounded-full bg-surface-container-lowest ambient-shadow-sm transition-transform peer-checked:translate-x-5 peer-checked:bg-secondary-container" />
      </span>
      {label}
    </label>
  );
}

export function Slider({ label, value, min = 0, max = 100, onChange }: {
  label: string;
  value?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-2 font-label-sm text-on-surface-variant">
      <span className="flex items-center justify-between"><span>{label}</span><span>{value ?? min}</span></span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange?.(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-container accent-secondary-container"
      />
    </label>
  );
}

export function MultiSelect<T extends string>({ options, selected, onChange, label }: {
  options: T[];
  selected: T[];
  onChange: (values: T[]) => void;
  label?: string;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      {label ? <legend className="font-label-sm text-on-surface-variant">{label}</legend> : null}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? selected.filter((v) => v !== option) : [...selected, option])}
              className={cn(
                "rounded-full px-4 py-1.5 font-label-sm transition-colors",
                active ? "bg-secondary-container text-on-secondary-fixed" : "bg-surface-container text-on-surface-variant",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function DatePicker({ label, value, onChange }: { label?: string; value?: string; onChange?: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label ? <span className="font-label-sm text-on-surface-variant">{label}</span> : null}
      <input type="date" value={value} onChange={(e) => onChange?.(e.target.value)} className={fieldClass} />
    </label>
  );
}

export function FileUpload({ label = "Glissez-déposez vos fichiers ici ou parcourir", accept, multiple }: {
  label?: string;
  accept?: string;
  multiple?: boolean;
}) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-outline-variant bg-surface-container-lowest px-6 py-8 text-center hover:border-secondary-container">
      <span className="material-symbols-outlined text-outline" aria-hidden="true">cloud_upload</span>
      <span className="font-body-md text-on-surface">{label}</span>
      <span className="font-body-sm text-on-surface-variant">PDF, DOCX, PNG — 10 Mo max</span>
      <input type="file" accept={accept} multiple={multiple} className="sr-only" />
    </label>
  );
}
