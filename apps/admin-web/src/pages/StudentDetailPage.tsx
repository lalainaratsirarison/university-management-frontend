import { useQuery } from "@tanstack/react-query";
import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Button, Card, EmptyState, Skeleton } from "@university/ui";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";
import { StudentRecord } from "../features/students/StudentRecord";

export function StudentDetailPage() {
  const { id } = useParams();
  const { search, state } = useLocation();
  const records = useQuery({ queryKey: studentsKey, queryFn: mockStudents.list });
  const returnTo = "/etudiants" + search;
  if (records.isPending) return <Card className="ui-panel"><Skeleton label="Chargement de la fiche étudiant" /></Card>;
  if (records.isError) return <Alert tone="danger">La fiche étudiant est indisponible.
    <Button variant="ghost" onClick={() => { void records.refetch(); }}>Réessayer</Button>
  </Alert>;
  const student = records.data.find((entry) => entry.id === id);
  if (!student) return <Card className="ui-panel"><EmptyState title="Étudiant introuvable"
    description="Aucun dossier ne correspond à ce matricule."
    action={<Link to={returnTo}>Retour à la liste des étudiants</Link>} /></Card>;
  return <StudentRecord key={student.id} student={student} returnTo={returnTo} search={search}
    notice={typeof state?.studentNotice === "string" ? state.studentNotice : undefined} />;
}
