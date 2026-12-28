import type { ReactNode } from "react";
import { Card } from "./Card";

export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <Card className="ui-panel">
    <div className="ui-panel-header"><h2>{title}</h2>{action}</div>
    {children}
  </Card>;
}
