import { useSearchParams } from "react-router-dom";
import { SubjectEditor } from "../../features/teaching/SubjectEditor";

export function SubjectCreatePage() {
  const [params] = useSearchParams();
  return <SubjectEditor initialProgram={params.get("formation") ?? ""} />;
}
