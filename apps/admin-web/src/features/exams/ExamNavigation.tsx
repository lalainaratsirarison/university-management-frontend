import { NavLink } from "react-router-dom";

export function ExamNavigation() {
  return <nav className="ui-inline" aria-label="Rubriques des examens">
    <NavLink className="ui-button ui-button--outline ui-button--sm" to="/examens" end>Vue d’ensemble</NavLink>
    <NavLink className="ui-button ui-button--outline ui-button--sm" to="/examens/sessions">Sessions d’examen</NavLink>
  </nav>;
}
