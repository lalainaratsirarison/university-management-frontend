import { Link, useParams } from "react-router-dom";
import { EmptyState } from "@university/ui";
import { SubjectEditor } from "../../features/teaching/SubjectEditor";
import { mockSubjects } from "@university/mocks/teaching/subjectCatalog";

export function SubjectEditPage() {
  const { id } = useParams();
  const subject = mockSubjects.list().find((entry) => entry.id === id);
  return subject ? <SubjectEditor subject={subject} />
    : <EmptyState title="Matière introuvable" action={<Link to="/matieres">Voir les matières</Link>} />;
}
