import { cn } from "@university/utils";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

type AlertVariant = "info" | "success" | "warning" | "danger";

const alertStyles: Record<AlertVariant, string> = {
  info: "border-info/30 bg-info-light text-info dark:bg-info/10",
  success: "border-success/30 bg-success-light text-success dark:bg-success/10",
  warning: "border-warning/30 bg-warning-light text-warning dark:bg-warning/10",
  danger: "border-danger/30 bg-danger-light text-danger dark:bg-danger/10",
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  message?: string;
  icon?: ReactNode;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "info", title, message, icon, children, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex gap-3 rounded-lg border p-4 text-sm", alertStyles[variant], className)}
      {...props}
    >
      {icon ? <span aria-hidden="true" className="mt-0.5 shrink-0">{icon}</span> : null}
      <div>
        {title ? <p className="font-semibold">{title}</p> : null}
        {message ? <p className={cn(title ? "mt-1" : "")}>{message}</p> : null}
        <div className={cn(!message ? (title ? "mt-1" : "") : "")}>{children}</div>
      </div>
    </div>
  )
);
Alert.displayName = "Alert";

/** État vide — illustration + message + action */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900", className)}>
      {icon ? <div aria-hidden="true" className="mb-4 text-slate-400">{icon}</div> : null}
      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{title}</h3>
      {description ? <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

/** Squelette de chargement */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-slate-200 dark:bg-slate-800", className)} />;
}

/** Avatar avec initiales */
export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      role="img"
      aria-label={name}
      className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-800 font-display text-sm font-semibold text-white", className)}
    >
      {initials}
    </span>
  );
}
