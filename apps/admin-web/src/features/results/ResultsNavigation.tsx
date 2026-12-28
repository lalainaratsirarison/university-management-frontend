import { NavLink } from "react-router-dom";

export function ResultsNavigation() {
  return <nav className="ui-inline" aria-label="Rubriques des résultats">
    <NavLink className="ui-button ui-button--outline ui-button--sm" to="/resultats" end>Résultats semestriels</NavLink>
    <NavLink className="ui-button ui-button--outline ui-button--sm" to="/jurys">Jurys</NavLink>
    <NavLink className="ui-button ui-button--outline ui-button--sm" to="/bulletins">Bulletins et relevés</NavLink>
  </nav>;
}
