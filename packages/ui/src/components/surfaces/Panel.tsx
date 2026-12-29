import type { ReactNode } from "react";
import { Card } from "./Card";

export function Panel({ title, action, className, children }: { title: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return <Card className={"ui-panel" + (className ? " " + className : "")}>
    <div className="ui-panel-header"><h2>{title}</h2>{action}</div>
    {children}
  </Card>;
}
