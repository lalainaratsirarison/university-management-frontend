import { useParams } from "react-router-dom";
import { useGradeView } from "../../features/evaluations/useGradeView";
import { GradeSheet } from "../../../../shared/evaluations/GradeSheet";

export function EvaluationGradesPage() {
  const { id } = useParams();
  return <GradeSheet key={id} id={id ?? ""} {...useGradeView()} detailLink={(evaluationId) => "/evaluations/" + evaluationId} />;
}
