import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Breadcrumb, Card, EmptyState, PageHeader } from "@university/ui";

export function PortalPage({ title, homeLabel = "Accueil", children }: {
  title: string;
  homeLabel?: string;
  children: ReactNode;
}) {
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: homeLabel, to: "/" }, { label: title }]} />
    <PageHeader title={title} />
    {children}
  </div>;
}

export function PortalNotFound() {
  return <Card><EmptyState title="Page introuvable" action={<Link to="/">Revenir à l’accueil</Link>} /></Card>;
}
