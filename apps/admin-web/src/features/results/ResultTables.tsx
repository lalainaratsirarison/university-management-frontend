import { Link } from "react-router-dom";
import { Badge, DataTable, Panel, type Column } from "@university/ui";
import { scoreFormat } from "@university/mocks/evaluations/evaluationModels";
import { decisions, type SemesterResult, type SubjectResult, type UnitResult } from "@university/mocks/results/resultModels";

export function semesterScore(score: number | null) {
  return score === null ? "—" : scoreFormat.format(score) + " / 20";
}

export function SemesterTable({ rows, edit, complete }: { rows: SemesterResult[]; edit?: (row: SemesterResult) => void; complete?: boolean }) {
  const columns: Column<SemesterResult>[] = [
    { id: "student", label: "Étudiant", render: (row) => <div className="ui-item-copy"><strong>{row.name}</strong><small>{row.studentId}{row.group && " · " + row.group}</small></div> },
    { id: "average", label: "Moyenne", render: (row) => semesterScore(row.average) },
    { id: "credits", label: "Crédits acquis", render: (row) => scoreFormat.format(row.acquired) + " / " + scoreFormat.format(row.credits) },
    { id: "compensated", label: "Compensation", render: (row) => row.units.some(({ compensated }) => compensated) ? "Appliquée" : "—" },
    { id: "decision", label: "Décision", render: (row) => <div className="ui-item-copy">
      <Badge variant={row.decision === "passed" ? "success" : "warning"}>{row.decision ? decisions[row.decision] : "Dossier incomplet"}</Badge>
      {row.comment && <small>{row.comment}</small>}
    </div> },
  ];
  if (edit) columns.push({ id: "details", label: "Dossier", render: (row) => <button type="button" className="ui-button ui-button--outline ui-button--sm"
    onClick={() => edit(row)} aria-label={"Consulter le dossier de " + row.name}>Consulter</button> });
  return <DataTable caption="Décisions du jury par étudiant" rows={rows} columns={columns} rowKey={({ studentId }) => studentId} pageSize={complete ? rows.length : undefined} />;
}

export function SemesterBreakdown({ row, sources = false }: { row: SemesterResult; sources?: boolean }) {
  const subjects: Column<SubjectResult>[] = [
    { id: "title", label: "Matière / EC", render: (subject) => <div className="ui-item-copy"><strong>{subject.title}</strong><small>{subject.unit} · {subject.mandatory ? "Obligatoire" : "Optionnel"}</small></div> },
    { id: "coefficient", label: "Coef.", render: (subject) => subject.coefficient },
    { id: "credits", label: "ECTS", render: (subject) => subject.credits },
    { id: "average", label: "Note", render: (subject) => <div className="ui-item-copy"><strong>{semesterScore(subject.average)}</strong>{subject.problem && <small>{subject.problem}</small>}</div> },
    { id: "result", label: "Résultat", render: (subject) => subject.average === null ? "—" : subject.average >= subject.minimum ? "Acquis" :
      row.units.some((unit) => unit.id === subject.unitId && unit.compensated) ? "Compensé" : "Non acquis" },
  ];
  if (sources) subjects.push({ id: "sources", label: "Sources", render: (subject) => <div className="ui-item-copy">{subject.source.map(({ id, revision }) =>
    <Link key={id} to={"/evaluations/" + id}>{id} · rév. {revision}</Link>)}</div> });
  const units: Column<UnitResult>[] = [
    { id: "unit", label: "Unité d’enseignement", render: (unit) => unit.title },
    { id: "average", label: "Moyenne", render: (unit) => semesterScore(unit.average) },
    { id: "credits", label: "ECTS acquis", render: (unit) => scoreFormat.format(unit.acquired) + " / " + scoreFormat.format(unit.credits) },
  ];
  return <>
    <DataTable caption="Notes par matière" columns={subjects} rows={row.subjects} rowKey={({ id }) => id} pageSize={row.subjects.length} />
    <DataTable caption="Synthèse par unité d’enseignement" columns={units} rows={row.units} rowKey={({ id }) => id} pageSize={row.units.length} />
  </>;
}

export function SemesterSummary({ row }: { row: SemesterResult }) {
  return <Panel title="Synthèse du semestre">
    <dl className="admin-record-values">
      <div><dt>Moyenne</dt><dd>{semesterScore(row.average)}</dd></div>
      <div><dt>Crédits acquis</dt><dd>{scoreFormat.format(row.acquired)} / {scoreFormat.format(row.credits)}</dd></div>
      <div><dt>Crédits restants</dt><dd>{scoreFormat.format(Math.max(0, row.credits - row.acquired))}</dd></div>
      <div><dt>Décision</dt><dd>{row.decision ? decisions[row.decision] : "En attente"}</dd></div>
    </dl>
    {row.comment && <p>{row.comment}</p>}
  </Panel>;
}
