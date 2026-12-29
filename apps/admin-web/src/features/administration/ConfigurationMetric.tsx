/** Chiffre clé d’une fiche. */
export function ConfigurationMetric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="admin-figure"><span className="ui-muted">{label}</span><strong>{value}</strong>{detail && <small className="ui-muted">{detail}</small>}</div>;
}
