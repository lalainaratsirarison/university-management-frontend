import type { ReactNode } from "react";
import { Card } from "@university/ui";

export function HomeSection({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <section className="home-section">
    <div className="home-section-heading"><h2>{title}</h2>{action}</div>
    {children}
  </section>;
}

export interface HomeRow { id: string; title: string; detail?: string; lead?: ReactNode; end?: ReactNode; late?: boolean }

export function HomeRows({ rows }: { rows: readonly HomeRow[] }) {
  return <Card><ul className="home-rows">{rows.map(({ id, title, detail, lead, end, late }) => <li key={id} data-late={late || undefined}>
    {lead !== undefined && <span className="home-lead">{lead}</span>}
    <span className="ui-item-copy"><strong>{title}</strong>{detail && <small className="ui-muted">{detail}</small>}</span>
    {end}
  </li>)}</ul></Card>;
}
