import { Link } from "react-router-dom";
import { DataTable, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { scoreFormat, scoreLabel } from "@university/mocks/evaluations/evaluationModels";
import { releasedGrades } from "@university/mocks/evaluations/mockEvaluations";

type Row = ReturnType<typeof releasedGrades>[number];

export function PublishedStudentGrades({ studentId, yearId, link }: { studentId: string; yearId: string; link: boolean }) {
  const rows = releasedGrades(studentId, yearId);
  if (!rows.length) return null;
  const columns: Column<Row>[] = [
    { id: "name", label: "Évaluation", render: ({ evaluation }) => <div className="ui-item-copy">
      <strong>{link ? <Link to={"/evaluations/" + evaluation.id + "/notes"}>{evaluation.title}</Link> : evaluation.title}</strong>
      <small>{evaluation.subject} · {academicDate(evaluation.date)}</small></div> },
    { id: "raw", label: "Note et barème", render: ({ evaluation, grade }) => scoreLabel(grade, evaluation.maxScore) },
    { id: "normalized", label: "Note sur 20", render: ({ grade }) => grade.normalizedScore === null ? "—" : scoreFormat.format(grade.normalizedScore) + " / 20" },
    { id: "coefficient", label: "Coefficient", render: ({ evaluation }) => evaluation.coefficient },
  ];
  return <Panel title="Notes d’évaluation publiées">
    <DataTable caption="Notes d’évaluation publiées" rows={rows} columns={columns} rowKey={({ evaluation }) => evaluation.id} />
  </Panel>;
}
