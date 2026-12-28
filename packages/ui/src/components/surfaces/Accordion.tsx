import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function Accordion({ items }: { items: readonly { id: string; title: string; content: ReactNode }[] }) {
  return <div className="ui-stack">{items.map(({ id, title, content }) => <details className="ui-disclosure" key={id}>
    <summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary>
    <div>{content}</div>
  </details>)}</div>;
}
