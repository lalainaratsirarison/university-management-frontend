export function Skeleton({ label = "Chargement" }: { label?: string }) {
  return <div className="ui-skeleton" role="status" aria-label={label}><span /><span /><span /></div>;
}
