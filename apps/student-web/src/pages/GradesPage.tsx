import { DataTable, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { scoreFormat, scoreLabel } from "@university/mocks/evaluations/evaluationModels";
import { PortalPage } from "../../../shared/PortalPage";
import { PublishedGrades } from "../PublishedGrades";
import type { PublishedGrade } from "../usePublishedGrades";

const columns: Column<PublishedGrade>[] = [
  { id: "name", label: "Évaluation", render: ({ evaluation }) => <div className="ui-item-copy">
    <strong>{evaluation.title}</strong><small>{evaluation.subject} · {academicDate(evaluation.date)}</small></div> },
  { id: "raw", label: "Note", render: ({ evaluation, grade }) => scoreLabel(grade, evaluation.maxScore) },
  { id: "normalized", label: "Note sur 20", render: ({ grade }) => grade.normalizedScore === null ? "—" : scoreFormat.format(grade.normalizedScore) + " / 20" },
  { id: "coefficient", label: "Coefficient", render: ({ evaluation }) => evaluation.coefficient },
];

export function GradesPage() {
  return <PortalPage title="Notes et résultats">
    <Panel title="Notes publiées">
      <PublishedGrades>{(grades) =>
        <DataTable caption="Notes publiées" rows={grades} columns={columns} rowKey={({ evaluation }) => evaluation.id} />}
      </PublishedGrades>
    </Panel>
  </PortalPage>;
}
