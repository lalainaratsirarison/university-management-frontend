import type { ReactNode } from "react";

/** Barre d’enregistrement qui reste visible pendant la saisie d’une feuille. */
export function EntryBar({ done, total, dirty, children }: { done: number; total: number; dirty: boolean; children: ReactNode }) {
  return <div className="entry-bar" role="group" aria-label="Enregistrement">
    <span role="status"><strong>{done} sur {total}</strong> renseignés{dirty && <small>, modifications non enregistrées</small>}</span>
    <div className="ui-inline">{children}</div>
  </div>;
}
