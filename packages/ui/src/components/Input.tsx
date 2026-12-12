import { type InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@university/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, icon, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    return (
      <div className="flex flex-col gap-1.5">
        {label ? (
          <label htmlFor={inputId} className="font-label-sm text-on-surface-variant">
            {label}
          </label>
        ) : null}
        <div className="relative">
          {icon ? <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-outline">{icon}</span> : null}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${inputId}-desc` : undefined}
            className={cn(
              "h-11 w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 font-body-md text-on-surface",
              "placeholder:text-outline hover:border-outline focus:border-secondary-container focus:outline-none focus:ring-2 focus:ring-secondary-container/40",
              icon && "pl-10",
              error && "border-error focus:ring-error/40",
              className
            )}
            {...props}
          />
        </div>
        {error ? (
          <p id={`${inputId}-desc`} className="font-body-sm text-error">{error}</p>
        ) : hint ? (
          <p id={`${inputId}-desc`} className="font-body-sm text-on-surface-variant">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
