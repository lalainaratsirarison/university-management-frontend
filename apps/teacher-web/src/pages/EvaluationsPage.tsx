import { Link } from "react-router-dom";
import { Badge, DataTable, EmptyState, Panel, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { evaluationStatuses, isReleased, type Evaluation } from "@university/mocks/evaluations/evaluationModels";
import { teacherEvaluations } from "@university/mocks/portals/teacherPortal";
import { PortalPage } from "../../../shared/PortalPage";
import { useTeacher } from "../useTeacher";

const columns: Column<Evaluation>[] = [
  { id: "title", label: "Évaluation", render: (item) => <div className="ui-item-copy teacher-list-cell">
    <Link to={"/evaluations/" + item.id + "/notes"}>{item.title}</Link><small>{item.typeLabel} · {item.subject}</small></div> },
  { id: "public", label: "Public", render: (item) => <div className="ui-item-copy teacher-list-cell">
    <strong>{item.program} · {item.level}</strong><small>{item.targets.map(({ label }) => label).join(", ")}</small></div> },
  { id: "date", label: "Date", compare: (a, b) => a.date.localeCompare(b.date), render: (item) => <div className="ui-item-copy teacher-list-cell">
    <strong>{academicDate(item.date)}</strong><small>{item.yearId} · {item.period}</small></div> },
  { id: "completion", label: "Avancement", render: ({ rows }) => rows.length
    ? rows.filter(({ status }) => status !== "pending").length + " / " + rows.length : "—" },
  { id: "status", label: "Statut", render: (item) => <Badge variant={isReleased(item) ? "success" : item.status === "review" ? "warning" : "default"}>
    {evaluationStatuses[item.status]}</Badge> },
];

export function EvaluationsPage() {
  const evaluations = teacherEvaluations(useTeacher().id);
  return <PortalPage title="Évaluations">
    <Panel title="Mes évaluations">
      {evaluations.length ? <DataTable caption="Mes évaluations" rows={evaluations} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune évaluation" description="L’administration crée les évaluations de vos enseignements." />}
    </Panel>
  </PortalPage>;
}
