import { Link } from "react-router-dom";
import { Badge, Button, DataTable, EmptyState, Panel, type Column } from "@university/ui";
import { curriculumTotals, type CurriculumRow } from "@university/mocks/teaching/curriculumModels";

export function CurriculumContent({ rows, canReadTeachers, createOfferFor, onEdit, onRemove }: {
  rows: CurriculumRow[];
  canReadTeachers: boolean;
  createOfferFor?: string;
  onEdit?: (row: CurriculumRow) => void;
  onRemove?: (row: CurriculumRow) => void;
}) {
  const levels = new Map<number, CurriculumRow[]>();
  for (const row of [...rows].sort((a, b) => a.level - b.level || a.periodLabel.localeCompare(b.periodLabel, "fr", { numeric: true }))) {
    const level = levels.get(row.level);
    if (level) level.push(row);
    else levels.set(row.level, [row]);
  }
  const columns: Column<CurriculumRow>[] = [
    { id: "subject", label: "Élément constitutif", render: (row) => <div className="ui-item-copy">
      <strong>{canReadTeachers ? <Link to={"/matieres/" + row.subjectId}>{row.subjectLabel}</Link> : row.subjectLabel}</strong>
      <small>{row.subjectId} · {row.mandatory ? "Obligatoire" : "Optionnel"}</small></div> },
    { id: "credits", label: "ECTS", render: ({ credits }) => credits },
    { id: "coefficient", label: "Coefficient", render: ({ coefficient }) => coefficient },
    { id: "hours", label: "Heures", render: ({ hours }) => hours + " h" },
    { id: "grade", label: "Note minimale", render: ({ minimumGrade }) => minimumGrade + " / 20" },
  ];
  if (onEdit && onRemove) columns.push({ id: "actions", label: "Actions", render: (row) => <div className="ui-inline">
    <Button size="sm" variant="ghost" aria-label={"Modifier " + row.subjectLabel} onClick={() => onEdit(row)}>Modifier</Button>
    <Button size="sm" variant="ghost" aria-label={"Retirer " + row.subjectLabel} onClick={() => onRemove(row)}>Retirer</Button>
  </div> });
  if (createOfferFor) columns.push({ id: "offer", label: "Enseignement", render: (row) =>
    <Link className="admin-curriculum-link" to={"/enseignements/nouveau?" + new URLSearchParams({ programme: createOfferFor, ec: row.id })}>
      Planifier
    </Link> });
  return levels.size ? [...levels.entries()].map(([level, entries]) => {
    const periods = [...new Set(entries.map(({ periodId }) => periodId))];
    return <Panel key={level} title={entries[0].levelLabel}>
      {periods.map((periodId) => {
        const periodRows = entries.filter((row) => row.periodId === periodId);
        const units = [...new Set(periodRows.map(({ unitId }) => unitId))];
        const totals = curriculumTotals(periodRows);
        return <section className="admin-curriculum-period" key={periodId}>
          <div className="ui-panel-header"><h3>{periodRows[0].periodLabel}</h3><Badge>{totals.credits} ECTS · {totals.hours} h</Badge></div>
          {units.map((unitId) => {
            const unitRows = periodRows.filter((row) => row.unitId === unitId);
            return <section key={unitId} className="ui-stack">
              <h4><Link to={"/ues/" + unitId}>{unitRows[0].unitLabel}</Link></h4>
              <DataTable caption={[entries[0].levelLabel, periodRows[0].periodLabel, unitRows[0].unitLabel].join(" · ")}
                rows={unitRows} columns={columns} rowKey={({ id }) => id} />
            </section>;
          })}
        </section>;
      })}
    </Panel>;
  }) : <EmptyState title="Aucun EC dans cette sélection" />;
}
