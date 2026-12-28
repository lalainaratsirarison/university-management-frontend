import { Link, useParams } from "react-router-dom";
import { EmptyState } from "@university/ui";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { TeacherFormView } from "../../features/teachers/TeacherFormView";

export function TeacherEditPage() {
  const { id } = useParams();
  const teacher = mockTeachers.list().teachers.find((entry) => entry.id === id);
  if (!teacher) return <EmptyState title="Enseignant introuvable" action={<Link to="/enseignants">Voir les enseignants</Link>} />;
  return <TeacherFormView teacher={teacher} />;
}
