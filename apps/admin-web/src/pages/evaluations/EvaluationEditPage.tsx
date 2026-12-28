import { Link, useParams } from "react-router-dom";
import { EmptyState } from "@university/ui";
import { EvaluationEditor } from "../../features/evaluations/EvaluationEditor";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";

export function EvaluationEditPage() {
  const { id } = useParams();
  const item = mockEvaluations.list().find((entry) => entry.id === id);
  return item ? <EvaluationEditor key={id} item={item} />
    : <EmptyState title="Évaluation introuvable" action={<Link to="/evaluations">Voir les évaluations</Link>} />;
}
