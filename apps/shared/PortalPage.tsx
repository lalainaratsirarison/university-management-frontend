import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Card, EmptyState, PageHeader } from "@university/ui";

export function PortalPage({ title, children }: {
  title: string;
  children: ReactNode;
}) {
  return <div className="ui-dashboard">
    <PageHeader title={title} />
    {children}
  </div>;
}

export function PortalNotFound() {
  return <Card><EmptyState title="Page introuvable" action={<Link to="/">Revenir à l’accueil</Link>} /></Card>;
}
