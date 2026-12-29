import type { ReactNode } from "react";
import { Button } from "../actions/Button";

/** Recherche et filtres sur une ligne. Les libellés des listes restent lus par les lecteurs d’écran. */
export function FilterBar({ search, children, result, onReset }: {
  search?: ReactNode;
  children?: ReactNode;
  result: string;
  /** À fournir seulement quand un filtre est actif. */
  onReset?: () => void;
}) {
  return <div className="ui-filter-bar">
    {search}{children}
    {onReset && <Button variant="ghost" onClick={onReset}>Effacer les filtres</Button>}
    <span role="status" className="ui-muted">{result}</span>
  </div>;
}
