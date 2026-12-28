export function ChoiceGroup({ legend, name, options, multiple = false }: {
  legend: string;
  name: string;
  options: readonly { value: string; label: string }[];
  multiple?: boolean;
}) {
  return <fieldset className="ui-choices"><legend>{legend}</legend>
    {options.map(({ value, label }) => <label key={value}>
      <input type={multiple ? "checkbox" : "radio"} name={name} value={value} /> {label}
    </label>)}
  </fieldset>;
}
