import { NavLink } from "react-router-dom";
import { useAdmin } from "../../layouts/AdminLayout";

export function DocumentNavigation() {
  const { canDepositDocuments, canGenerateDocuments } = useAdmin();
  const links = [
    ["/documents", "Registre"], ["/documents/validations", "À vérifier"], ["/documents/types", "Types de documents"],
    ["/documents/modeles", "Modèles"],
  ];
  if (canDepositDocuments) links.push(["/documents/depot", "Déposer"]);
  if (canGenerateDocuments) links.push(["/documents/generation", "Générer"]);
  return <nav className="ui-inline" aria-label="Rubriques des documents">
    {links.map(([to, label]) => <NavLink className="ui-button ui-button--outline ui-button--sm" key={to} to={to} end>{label}</NavLink>)}
  </nav>;
}
