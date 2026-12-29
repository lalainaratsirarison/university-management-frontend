import { Link, NavLink, useLocation } from "react-router-dom";
import { currentItem } from "@university/ui";
import { financeGroups } from "../../layouts/adminNavigation";

export function FinanceNavigation() {
  const { pathname } = useLocation();
  const active = currentItem(financeGroups, pathname);
  return <nav className="admin-section-nav" aria-label="Rubriques de la scolarité financière">
    <div className="ui-tabs">
      {financeGroups.map((group) => <Link key={group.id} to={group.to} aria-current={group === active ? "true" : undefined}>{group.label}</Link>)}
    </div>
    {active?.pages && <div className="ui-inline">
      {active.pages.map(({ to, label }) => <NavLink key={to} to={to} end className="ui-button ui-button--outline ui-button--sm">{label}</NavLink>)}
    </div>}
  </nav>;
}
