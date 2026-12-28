import type { ReactNode } from "react";
import { Info, type LucideIcon } from "lucide-react";

export function EmptyState({ title, description, icon: Icon = Info, action }: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
}) {
  return <div className="ui-empty">
    <span className="ui-icon-chip"><Icon aria-hidden="true" size={24} /></span>
    <h3>{title}</h3>
    {description && <p className="ui-muted">{description}</p>}
    {action}
  </div>;
}
