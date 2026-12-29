import { NavLink } from "react-router-dom";

/** Pages d’une même rubrique ; la page ouverte est signalée. */
export function SectionLinks({ label, links }: { label: string; links: readonly (readonly [to: string, label: string])[] }) {
  return <nav className="ui-inline admin-links" aria-label={label}>
    {links.map(([to, text]) => <NavLink key={to} className="ui-button ui-button--outline ui-button--sm" to={to} end>{text}</NavLink>)}
  </nav>;
}
