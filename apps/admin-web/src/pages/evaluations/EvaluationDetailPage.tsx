import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, EmptyState, PageHeader, Panel } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { EvaluationHistory } from "../../../../shared/evaluations/EvaluationHistory";
import { EvaluationWorkflow } from "../../../../shared/evaluations/EvaluationWorkflow";
import { useGradeView } from "../../features/evaluations/useGradeView";
import { evaluationStatuses, isReleased } from "@university/mocks/evaluations/evaluationModels";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { useAdmin } from "../../layouts/AdminLayout";

export function EvaluationDetailPage() {
  const { id } = useParams();
  return <EvaluationDetail id={id ?? ""} key={id} />;
}

function EvaluationDetail({ id }: { id: string }) {
  const { state } = useLocation();
  const { canEditEvaluations, canReadOffers } = useAdmin();
  const { access, accounts } = useGradeView();
  const [item, setItem] = useState(() => mockEvaluations.list().find((entry) => entry.id === id));
  const [message, setMessage] = useState(typeof state?.message === "string" ? state.message : "");
  if (!item) return <EmptyState title="Évaluation introuvable" action={<Link to="/evaluations">Voir les évaluations</Link>} />;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Évaluations", to: "/evaluations" }, { label: item.id }]} />
    <PageHeader title={item.title} description={[item.subject, item.level, item.yearId, item.period].join(" · ")}
      context={<Badge variant={isReleased(item) ? "success" : "default"}>{evaluationStatuses[item.status]}</Badge>}
      action={<div className="ui-inline">
        {canEditEvaluations && item.status === "draft" && <Link className="ui-button ui-button--outline" to="modifier">Modifier l’évaluation</Link>}
        {item.rows.length > 0 && <Link className="ui-button ui-button--primary" to="notes">Voir la feuille de notes</Link>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Paramètres de l’évaluation">
      <dl className="admin-record-values">
        <div><dt>Type</dt><dd>{item.typeLabel}</dd></div><div><dt>Date</dt><dd>{academicDate(item.date)}</dd></div>
        <div><dt>Barème</dt><dd>Sur {item.maxScore}</dd></div><div><dt>Note de passage</dt><dd>{item.passingScore} / {item.maxScore}</dd></div>
        <div><dt>Coefficient</dt><dd>{item.coefficient}</dd></div>
        <div><dt>Enseignement</dt><dd>{canReadOffers ? <Link to={"/enseignements/" + item.offerId}>{item.subject}</Link> : item.subject}</dd></div>
        <div><dt>Public</dt><dd>{item.targets.map(({ label }) => label).join(", ")}</dd></div>
        <div><dt>Équipe</dt><dd>{item.teachers.join(", ") || "—"}</dd></div>
      </dl>
      {item.description && <p>{item.description}</p>}
      <EvaluationWorkflow item={item} access={access} onChange={(next, text) => { setItem(next); setMessage(text); }} />
    </Panel>
    <EvaluationHistory item={item} accounts={accounts} />
  </div>;
}
