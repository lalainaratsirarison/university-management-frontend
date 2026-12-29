import { Input, Select } from "@university/ui";
import { resultStatuses, scoreFormat, type GradeInput, type ResultStatus } from "@university/mocks/evaluations/evaluationModels";

export function GradeFields({ row, name, maximum, allowPending, onChange }: {
  row: GradeInput; name: string; maximum: number; allowPending?: boolean; onChange: (next: GradeInput) => void;
}) {
  return <div className="ui-stack entry-fields grade-fields">
    <div className="admin-settings-fields">
      <Select label={"Statut de " + name} value={row.status} onChange={(event) => {
        const status = event.target.value as ResultStatus;
        onChange({ ...row, status, rawScore: status === "scored" ? row.rawScore : null });
      }}>
        {Object.entries(resultStatuses).filter(([id]) => allowPending || id !== "pending")
          .map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </Select>
      <Input label={"Note de " + name} placeholder={"/ " + maximum} type="number" min={0} max={maximum} step={0.01}
        value={row.rawScore ?? ""} disabled={row.status !== "scored" && row.status !== "pending"}
        onChange={(event) => onChange({ ...row, status: event.target.value === "" && allowPending ? "pending" : "scored",
          rawScore: event.target.value === "" ? null : Number(event.target.value) })} />
    </div>
    {row.status === "scored" && row.rawScore !== null && row.rawScore >= 0 && row.rawScore <= maximum &&
      <small className="ui-muted">{scoreFormat.format(row.rawScore * 20 / maximum)} / 20</small>}
    <Input label={"Commentaire pour " + name} placeholder="Commentaire" value={row.comment} maxLength={240}
      onChange={(event) => onChange({ ...row, comment: event.target.value })} />
  </div>;
}
