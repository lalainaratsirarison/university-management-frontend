import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { AcademicHistory } from "../features/students/AcademicHistoryView";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";

export function AcademicHistoryPage() {
  const students = useQuery({ queryKey: studentsKey, queryFn: mockStudents.list });
  if (students.isPending) return <Card className="ui-panel"><Skeleton label="Chargement de l’historique académique" /></Card>;
  if (students.isError) return <Alert tone="danger">L’historique académique est indisponible.
    <Button variant="ghost" onClick={() => { void students.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <AcademicHistory students={students.data} />;
}
