import type { ReactNode } from "react";
import { Ellipsis } from "lucide-react";

export function ActionMenu({ label, children }: { label: string; children: ReactNode }) {
  return <details className="ui-disclosure ui-action-menu">
    <summary aria-label={label} title={label}><Ellipsis size={20} aria-hidden="true" /></summary>
    <div>{children}</div>
  </details>;
}
