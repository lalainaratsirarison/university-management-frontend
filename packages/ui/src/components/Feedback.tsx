import type { ReactNode } from "react";
import { cn } from "@university/utils";

export function Spinner({ className, label = "Chargement" }: { className?: string; label?: string }) {
  return (
    <span role="status" aria-label={label} className={cn("inline-flex items-center gap-2 font-label-sm text-on-surface-variant", className)}>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-outline-variant border-t-secondary-container" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-surface-container", className)} aria-hidden="true" />;
}

export function Alert({ tone = "info", title, children }: {
  tone?: "info" | "success" | "warning" | "error";
  title: string;
  children?: ReactNode;
}) {
  const styles = {
    info: "bg-secondary-fixed/40 text-on-secondary-fixed-variant",
    success: "bg-[#e7f6ec] text-[#166534]",
    warning: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    error: "bg-error-container text-on-error-container",
  } as const;
  return (
    <div role="alert" className={cn("rounded-lg p-4 font-body-md", styles[tone])}>
      <p className="font-label-lg">{title}</p>
      {children ? <div className="mt-1 font-body-sm">{children}</div> : null}
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg bg-surface-container-lowest px-6 py-12 text-center ambient-shadow">
      {icon ? <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container text-outline">{icon}</div> : null}
      <div>
        <p className="font-headline-sm text-headline-sm text-on-surface">{title}</p>
        {description ? <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Toast({ message, onClose }: { message: string; onClose?: () => void }) {
  return (
    <div role="status" className="action-toast">
      <span className="font-body-md">{message}</span>
      {onClose ? (
        <button type="button" onClick={onClose} className="ml-2 rounded-full px-2 font-label-sm text-gold" aria-label="Fermer">
          ×
        </button>
      ) : null}
    </div>
  );
}
