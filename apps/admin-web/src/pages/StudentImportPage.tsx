import { useQuery } from "@tanstack/react-query";
import { Alert, Card, Skeleton } from "@university/ui";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";
import { StudentImport } from "../features/students/StudentImport";

export function StudentImportPage() {
  const students = useQuery({ queryKey: studentsKey, queryFn: mockStudents.list });
  if (students.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des étudiants" /></Card>;
  if (students.isError) return <Alert tone="danger">Impossible de vérifier les dossiers existants.</Alert>;
  return <StudentImport students={students.data} />;
}
