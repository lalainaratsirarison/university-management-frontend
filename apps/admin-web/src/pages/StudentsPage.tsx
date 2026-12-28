import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";
import { StudentDirectory } from "../features/students/StudentDirectory";

export function StudentsPage() {
  const students = useQuery({ queryKey: studentsKey, queryFn: mockStudents.list });
  if (students.isPending) return <Card className="ui-panel"><Skeleton label="Chargement de la liste des étudiants" /></Card>;
  if (students.isError) return <Alert tone="danger">La liste des étudiants est indisponible.
    <Button variant="ghost" onClick={() => { void students.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <StudentDirectory students={students.data} />;
}
