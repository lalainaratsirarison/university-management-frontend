import { DataTable, EmptyState, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { scoreFormat, scoreLabel } from "@university/mocks/evaluations/evaluationModels";
import { PortalPage } from "../../../shared/PortalPage";
import { usePublishedGrades } from "../usePublishedGrades";

type Row = ReturnType<typeof usePublishedGrades>[number];

const columns: Column<Row>[] = [
  { id: "name", label: "Évaluation", render: ({ evaluation }) => <div className="ui-item-copy">
    <strong>{evaluation.title}</strong><small>{evaluation.subject} · {academicDate(evaluation.date)}</small></div> },
  { id: "raw", label: "Note", render: ({ evaluation, grade }) => scoreLabel(grade, evaluation.maxScore) },
  { id: "normalized", label: "Note sur 20", render: ({ grade }) => grade.normalizedScore === null ? "—" : scoreFormat.format(grade.normalizedScore) + " / 20" },
  { id: "coefficient", label: "Coefficient", render: ({ evaluation }) => evaluation.coefficient },
];

export function GradesPage() {
  const grades = usePublishedGrades();
  return <PortalPage title="Notes et résultats">
    <Panel title="Notes publiées">
      {grades.length
        ? <DataTable caption="Notes publiées" rows={grades} columns={columns} rowKey={({ evaluation }) => evaluation.id} />
        : <EmptyState title="Aucune note publiée" />}
    </Panel>
  </PortalPage>;
}
