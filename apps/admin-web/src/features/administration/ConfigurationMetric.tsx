import type { LucideIcon } from "lucide-react";
import { Card } from "@university/ui";

export function ConfigurationMetric({ label, value, detail, icon: Icon, tone = "surface" }: {
  label: string;
  value: string;
  detail?: string;
  icon: LucideIcon;
  tone?: "surface" | "ink" | "coral";
}) {
  return <Card tone={tone} className="ui-metric admin-configuration-metric">
    <div><span>{label}</span><span className="admin-configuration-icon"><Icon size={21} aria-hidden="true" /></span></div>
    <strong>{value}</strong>
    {detail && <small>{detail}</small>}
  </Card>;
}
