import { useSearchParams } from "react-router-dom";
import { EvaluationEditor } from "../../features/evaluations/EvaluationEditor";

export function EvaluationCreatePage() {
  const [params] = useSearchParams();
  return <EvaluationEditor preselected={params.get("enseignement") ?? ""} />;
}
