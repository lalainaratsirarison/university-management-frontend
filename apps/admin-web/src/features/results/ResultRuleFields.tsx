import { Select } from "@university/ui";
import type { SemesterRule } from "@university/mocks/results/resultModels";

export function ResultRuleFields({ rule, onChange }: { rule: SemesterRule; onChange: (rule: SemesterRule) => void }) {
  return <>
    <Select label="Calcul des crédits" value={rule.compensation ? "unit" : "subject"} onChange={(event) => onChange({ ...rule, compensation: event.target.value === "unit" })}>
      <option value="subject">Seuil propre à chaque matière</option>
      <option value="unit">Compensation dans chaque UE à partir de 10 / 20</option>
    </Select>
    <Select label="Absence non justifiée" value={rule.unjustifiedAsZero ? "zero" : "block"} onChange={(event) => onChange({ ...rule, unjustifiedAsZero: event.target.value === "zero" })}>
      <option value="block">Mettre le résultat en attente</option>
      <option value="zero">Compter zéro dans la moyenne</option>
    </Select>
  </>;
}
