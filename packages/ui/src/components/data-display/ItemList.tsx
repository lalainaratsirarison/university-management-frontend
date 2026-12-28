import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface ListItem {
  id: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  end?: ReactNode;
}
export function ItemList({ items }: { items: readonly ListItem[] }) {
  return <ul className="ui-item-list">{items.map(({ id, title, description, icon: Icon, end }) => (
    <li key={id}>
      {Icon && <span className="ui-icon-chip"><Icon size={21} aria-hidden="true" /></span>}
      <div className="ui-item-copy"><strong>{title}</strong>{description && <small className="ui-muted">{description}</small>}</div>
      {end}
    </li>
  ))}</ul>;
}
