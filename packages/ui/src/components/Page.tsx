import type { ReactNode } from "react";
import { cn } from "@university/utils";
import { Sidebar } from "./Sidebar";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1600px] px-4 md:px-8", className)}>{children}</div>;
}

/** Coquille standard des pages métier : sidebar officielle + en-tête + contenu. */
export function StandardPage({ title, description, domain, children, actions }: {
  title: string;
  description?: string;
  domain?: string;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar active="dashboard" />
      <div className="md:pl-20">
        <Container className="py-6 pb-24 md:pb-10">
          <PageHeader
            title={title}
            description={description}
            actions={actions}
            breadcrumb={
              <Breadcrumb
                items={[
                  { label: "UniPortail", href: "/" },
                  { label: domain ?? "Portail" },
                  { label: title },
                ]}
              />
            }
          />
          {children}
        </Container>
      </div>
    </div>
  );
}



export function PageHeader({ title, description, actions, breadcrumb }: {
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumb?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="space-y-1">
        {breadcrumb}
        <h1 className="font-headline-lg text-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">{title}</h1>
        {description ? <p className="font-body-md text-body-md text-on-surface-variant">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 font-label-sm text-on-surface-variant">
      {items.map((item, i) => (
        <span key={`${item.label}-${i}`} className="flex items-center gap-2">
          {i > 0 ? <span aria-hidden="true">/</span> : null}
          {item.href ? <a href={item.href} className="hover:text-secondary-container">{item.label}</a> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function SectionHeading({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="font-headline-sm text-headline-sm text-on-surface">{title}</h2>
      {action}
    </div>
  );
}

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
  const sizes = { sm: "h-8 w-8 text-label-sm", md: "h-10 w-10 text-label-lg", lg: "h-14 w-14 text-title-md" } as const;
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-primary-container font-label-lg text-on-primary", sizes[size])} aria-label={name}>
      {initials}
    </span>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-headline-sm text-headline-sm text-on-surface">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-headline-sm text-hero">I</span>
      {compact ? null : <span>INEDIT Université</span>}
    </span>
  );
}

export function MaterialIcon({ name, className }: { name: string; className?: string }) {
  return <span className={cn("material-symbols-outlined", className)} aria-hidden="true">{name}</span>;
}
