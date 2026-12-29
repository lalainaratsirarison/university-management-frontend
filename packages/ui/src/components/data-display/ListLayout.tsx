import type { ReactNode } from "react";
import { Card } from "../surfaces/Card";
import { Avatar } from "./Avatar";

/** Tableau, avec l’aperçu de la ligne choisie à droite quand la largeur le permet. */
export function ListLayout({ children, preview }: { children: ReactNode; preview?: ReactNode }) {
  return <div className="ui-list" data-preview={preview ? "" : undefined}>
    <Card className="ui-list-card">{children}</Card>
    {preview}
  </div>;
}

export function ListPreview({ label, name, detail, facts, action }: {
  label: string;
  name: string;
  detail: string;
  facts: readonly (readonly [label: string, value: ReactNode])[];
  action: ReactNode;
}) {
  return <aside className="ui-card ui-list-preview" aria-label={label}>
    <div className="ui-list-preview-heading"><Avatar name={name} /><div><h2>{name}</h2><span className="ui-muted">{detail}</span></div></div>
    <dl>{facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    {action}
  </aside>;
}
