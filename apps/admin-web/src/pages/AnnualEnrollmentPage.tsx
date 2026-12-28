import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { EnrollmentWizard } from "../features/students/EnrollmentWizard";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";

export function AnnualEnrollmentPage() {
  const [params] = useSearchParams();
  const students = useQuery({ queryKey: studentsKey, queryFn: mockStudents.list });
  if (students.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des dossiers étudiants" /></Card>;
  if (students.isError) return <Alert tone="danger">Les dossiers étudiants sont indisponibles.
    <Button variant="ghost" onClick={() => { void students.refetch(); }}>Réessayer</Button>
  </Alert>;
  const studentId = params.get("etudiant") ?? "";
  return <EnrollmentWizard key={studentId} students={students.data} initialStudentId={studentId} />;
}
