/** Cartes extraites de `uniportail_composants_variants` (Campus Moderne). */
import type { ReactNode } from "react";
import { cn } from "@university/utils";

export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-lg bg-surface-container-lowest p-6 ambient-shadow", className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-3 flex items-start justify-between gap-3", className)} {...props}>{children}</div>;
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("font-headline-sm text-headline-sm text-on-surface", className)} {...props}>{children}</h3>;
}

export function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("font-body-sm text-body-sm text-on-surface-variant", className)} {...props}>{children}</p>;
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("font-body-md text-body-md", className)} {...props}>{children}</div>;
}

export function CardFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 flex items-center gap-2", className)} {...props}>{children}</div>;
}

/** Carte noire à fort contraste (KPI / aperçu de cours). */
export function HeroCard({ label, value, hint, icon, children, className }: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col justify-between space-y-6 rounded-lg bg-primary-container p-6 text-on-primary", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-tertiary-fixed-dim px-3 py-1 font-label-sm text-label-sm text-on-tertiary-fixed">
          {label}
        </span>
        {icon ? (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-on-primary/10 text-tertiary-fixed-dim">
            <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
          </span>
        ) : null}
      </div>
      <div>
        <p className="font-headline-lg text-headline-lg text-on-primary">{value}</p>
        {hint ? <p className="font-body-md text-body-md text-on-primary-container">{hint}</p> : null}
        {children}
      </div>
    </div>
  );
}

/** Carte d'action corail. */
export function ActionCard({ badge, title, description, action, icon = "arrow_forward", className }: {
  badge?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col justify-between space-y-6 rounded-lg bg-secondary-container p-6 text-on-secondary-fixed", className)}>
      {badge ? (
        <span className="inline-flex w-fit items-center rounded-full bg-surface-container-lowest px-3 py-1 font-label-sm text-label-sm text-on-secondary-container">
          {badge}
        </span>
      ) : null}
      <div>
        <p className="font-headline-md text-headline-md text-surface-container-lowest">{title}</p>
        {description ? <p className="mt-2 font-body-md text-body-md">{description}</p> : null}
      </div>
      <div className="flex items-center justify-between">
        {action}
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed" aria-hidden="true">
          <span className="material-symbols-outlined">{icon}</span>
        </span>
      </div>
    </div>
  );
}

/** Carte de liste (vignette circulaire + indicateur à droite). */
export function ListCard({ avatar, title, subtitle, meta, indicator, className }: {
  avatar?: string;
  title: string;
  subtitle?: string;
  meta?: string;
  indicator?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4 rounded-2xl bg-surface-container-lowest p-4 ambient-shadow", className)}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-container font-label-lg text-on-surface-variant">
        {avatar ?? title.slice(0, 2).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-title-md text-title-md text-on-surface">{title}</p>
        {subtitle ? <p className="truncate font-body-sm text-body-sm text-on-surface-variant">{subtitle}</p> : null}
        {meta ? <p className="mt-1 font-label-sm text-label-sm text-outline">{meta}</p> : null}
      </div>
      {indicator}
    </div>
  );
}

export function StatCard({ label, value, icon, hint, tone = "light" }: {
  label: string;
  value: ReactNode;
  icon?: string;
  hint?: string;
  tone?: "light" | "gold" | "coral";
}) {
  const tones = {
    light: "bg-surface-container-lowest text-on-surface",
    gold: "bg-tertiary-fixed text-on-tertiary-fixed",
    coral: "bg-secondary-fixed text-on-secondary-fixed-variant",
  } as const;
  return (
    <div className={cn("flex flex-col gap-2 rounded-2xl p-5 ambient-shadow", tones[tone])}>
      <div className="flex items-center justify-between font-label-sm text-on-surface-variant">
        <span>{label}</span>
        {icon ? <span className="material-symbols-outlined" aria-hidden="true">{icon}</span> : null}
      </div>
      <p className="font-headline-md text-headline-md">{value}</p>
      {hint ? <p className="font-body-sm text-body-sm opacity-80">{hint}</p> : null}
    </div>
  );
}

export function ProfileCard({ name, role, initials, details, actions, className }: {
  name: string;
  role: string;
  initials: string;
  details?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-lg bg-surface-container-lowest p-6 ambient-shadow", className)}>
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-container font-headline-sm text-headline-sm text-on-primary">{initials}</span>
        <div>
          <p className="font-headline-sm text-headline-sm text-on-surface">{name}</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{role}</p>
        </div>
      </div>
      {details ? <div className="mt-4 font-body-md text-body-md">{details}</div> : null}
      {actions ? <div className="mt-4 flex gap-2">{actions}</div> : null}
    </div>
  );
}

export function AvatarStack({ names, size = "md" }: { names: string[]; size?: "sm" | "md" }) {
  const dims = size === "sm" ? "h-8 w-8 text-label-sm" : "h-10 w-10 text-label-lg";
  return (
    <div className="flex -space-x-2" aria-label={`${names.length} participants`}>
      {names.slice(0, 4).map((name) => (
        <span key={name} className={cn("flex items-center justify-center rounded-full bg-primary-container font-label-lg text-on-primary ring-2 ring-surface", dims)}>
          {name.slice(0, 1).toUpperCase()}
        </span>
      ))}
      {names.length > 4 ? (
        <span className={cn("flex items-center justify-center rounded-full bg-surface-container font-label-sm text-on-surface-variant ring-2 ring-surface", dims)}>
          +{names.length - 4}
        </span>
      ) : null}
    </div>
  );
}
