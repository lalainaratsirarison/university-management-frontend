import { Link } from "react-router-dom";

export function Breadcrumb({ items }: { items: readonly { label: string; to?: string }[] }) {
  return <nav aria-label="Fil d’Ariane" className="ui-breadcrumb"><ol>{items.map(({ label, to }, index) =>
    <li key={label}>{index === items.length - 1 ? <span aria-current="page">{label}</span> :
      to ? <Link to={to}>{label}</Link> : label}</li>
  )}</ol></nav>;
}
