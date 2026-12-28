export function BarChart({ title, max, values, unit = "" }: {
  title: string;
  max: number;
  values: readonly { label: string; value: number }[];
  unit?: string;
}) {
  return <figure className="ui-bar-chart"><figcaption>{title}</figcaption>
    <ul>{values.map(({ label, value }) => <li key={label}>
      <div><span>{label}</span><strong>{value}{unit}</strong></div>
      <meter aria-label={label} min={0} max={max} value={value} />
    </li>)}</ul>
  </figure>;
}
