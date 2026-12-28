import { NavLink } from "react-router-dom";

const links = [
  ["/finance", "Vue d’ensemble"], ["/finance/frais", "Types de frais"], ["/finance/tarifs", "Tarifs"],
  ["/finance/charges", "Charges"], ["/finance/echeanciers", "Échéanciers"], ["/finance/impayes", "Impayés"],
  ["/finance/factures", "Factures"], ["/finance/paiements", "Paiements"], ["/finance/recus", "Reçus"], ["/finance/remboursements", "Remboursements"],
  ["/finance/remises", "Remises"], ["/finance/penalites", "Pénalités"], ["/finance/caisse", "Caisse"], ["/finance/rapports", "Rapports"],
] as const;

export function FinanceNavigation() {
  return <nav className="ui-inline" aria-label="Rubriques de la scolarité financière">
    {links.map(([to, label]) => <NavLink key={to} to={to} end className="ui-button ui-button--outline ui-button--sm">{label}</NavLink>)}
  </nav>;
}
