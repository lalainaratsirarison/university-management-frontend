import type { LucideIcon } from "lucide-react";
import { Badge, type BadgeProps } from "./Badge";
import { Card } from "../surfaces/Card";

export function Metric({ label, value, note, tone, icon: Icon }: {
  label: string;
  value: string;
  note?: string;
  tone?: BadgeProps["variant"];
  icon: LucideIcon;
}) {
  return <Card className="ui-metric">
    <div><span>{label}</span><span className={"ui-icon-chip ui-badge--" + (tone || "default")}><Icon size={20} aria-hidden="true" /></span></div>
    <div><strong>{value}</strong>{note && <Badge variant={tone}>{note}</Badge>}</div>
  </Card>;
}
