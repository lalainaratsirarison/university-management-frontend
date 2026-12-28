import { Link } from "react-router-dom";

export function AttendanceLinks() {
  return <nav className="ui-inline" aria-label="Rubriques des présences">
    <Link className="ui-button ui-button--outline ui-button--sm" to="/presences">Séances</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to="/presences/justificatifs">Justificatifs</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to="/presences/statistiques">Statistiques</Link>
    <Link className="ui-button ui-button--outline ui-button--sm" to="/presences/alertes">Alertes et seuils</Link>
  </nav>;
}
