import type { ReactNode } from "react";
import { Badge, Card, Progress } from "@university/ui";
import { cohortStatuses, type Cohort } from "@university/mocks/academic-structure/structureModels";

export function UnitStatus({ archived }: { archived: boolean }) {
  return <Badge variant={archived ? "default" : "success"}>{archived ? "Archivé" : "Actif"}</Badge>;
}

export function ClassStatus({ cohort: { status } }: { cohort: Cohort }) {
  return <Badge variant={status === "active" ? "success" : status === "planned" ? "warning" : "default"}>{cohortStatuses[status]}</Badge>;
}

export function CapacityMeter({ label, occupied, capacity }: { label: string; occupied: number; capacity: number }) {
  return <div className="ui-stack admin-structure-capacity">
    <span>{occupied} / {capacity} places occupées</span>
    <Progress label={label} value={Math.min(occupied, capacity)} max={capacity} />
  </div>;
}

export function StructureCard({ title, code, archived, children, actions }: {
  title: string;
  code: string;
  archived: boolean;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return <Card className="ui-panel">
    <div className="ui-panel-header"><Badge>{code}</Badge><UnitStatus archived={archived} /></div>
    <h2>{title}</h2>
    {children}
    {actions && <div className="ui-inline">{actions}</div>}
  </Card>;
}
