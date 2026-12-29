/** Vues d’une liste : un statut par bouton, avec le nombre de lignes qu’il affiche. */
export function ListViews({ label, value, onChange, views }: {
  label: string;
  value: string;
  onChange: (id: string) => void;
  views: readonly { id: string; label: string; count: number }[];
}) {
  return <div className="ui-views" role="group" aria-label={label}>
    {views.map((view) => <button key={view.id} type="button" aria-pressed={view.id === value} onClick={() => onChange(view.id)}>
      {view.label} <span>{view.count}</span>
    </button>)}
  </div>;
}
