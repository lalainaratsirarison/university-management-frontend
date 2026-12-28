import { useReducer } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Card, EmptyState, PageHeader } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { mockAccounts } from "@university/mocks/accounts/mockAccounts";
import { evaluationStatuses } from "@university/mocks/evaluations/evaluationModels";
import { teacherEvaluations, teacherGrades, teacherRights } from "@university/mocks/portals/teacherPortal";
import { GradeSheet } from "../../../shared/evaluations/GradeSheet";
import type { GradeOperations } from "../../../shared/evaluations/EvaluationWorkflow";
import { usePortalSession } from "../../../shared/session/PortalSession";
import { useTeacher } from "../useTeacher";

export function EvaluationGradesPage() {
  const { id = "" } = useParams();
  const teacher = useTeacher();
  const accountId = usePortalSession().accountId ?? "";
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  const item = teacherEvaluations(teacher.id).find((entry) => entry.id === id);
  if (!item) return <Card><EmptyState title="Évaluation introuvable" action={<Link to="/evaluations">Voir mes évaluations</Link>} /></Card>;

  const allowed = teacherRights(accountId).grades;
  const grades = teacherGrades(teacher.id, accountId);
  // L’en-tête ci-dessous dépend de l’état : il doit suivre les changements faits dans la feuille.
  const operations: GradeOperations = { ...grades, transition(...args) {
    const next = grades.transition(...args);
    refresh();
    return next;
  } };
  return <div className="ui-dashboard">
    {!item.rows.length && <>
      <Breadcrumb items={[{ label: "Évaluations", to: "/evaluations" }, { label: item.title }]} />
      <PageHeader title={item.title} description={[item.subject, academicDate(item.date), "Barème / " + item.maxScore].join(" · ")}
        context={<Badge>{evaluationStatuses[item.status]}</Badge>} />
    </>}
    {!allowed && (item.status === "draft" || item.status === "entry") &&
      <Alert>Votre rôle ne permet pas de saisir les notes. L’évaluation est en consultation.</Alert>}
    <GradeSheet key={id} id={id} accounts={mockAccounts.list()} operations={operations}
      access={{ actorId: accountId, canEdit: allowed, canCancel: false, canValidate: false, canPublish: false, canCorrect: false }} />
  </div>;
}
