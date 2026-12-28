import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Alert, Card, Dialog, EmptyState, Skeleton } from "@university/ui";
import { StudentDossierForm } from "../features/students/StudentDossierForm";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";
import type { StudentIdentity } from "@university/mocks/students/studentInputs";
import { useAdmin } from "../layouts/AdminLayout";
import { StudentDetailPage } from "./StudentDetailPage";

export function StudentEditPage() {
  const { id } = useParams();
  const { search } = useLocation();
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const client = useQueryClient();
  const students = useQuery({ queryKey: studentsKey, queryFn: mockStudents.list });
  const student = students.data?.find((item) => item.id === id);
  const destination = "/etudiants/" + id + search;
  const update = useMutation({
    mutationFn: (input: StudentIdentity & { suspended: boolean }) => mockStudents.update(id ?? "", input, profile.id),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: studentsKey });
      navigate(destination, { replace: true, state: { studentNotice: "Dossier étudiant modifié." } });
    },
  });
  const close = () => { if (!update.isPending) navigate(destination, { replace: true }); };
  if (students.isPending) return <Card className="ui-panel"><Skeleton label="Chargement du dossier" /></Card>;
  if (students.isError) return <Alert tone="danger">Impossible de charger le dossier.</Alert>;
  if (!student) return <Card><EmptyState title="Étudiant introuvable" action={<Link to={"/etudiants" + search}>Retour aux étudiants</Link>} /></Card>;
  return <>
    <StudentDetailPage />
    <Dialog title="Modifier le dossier étudiant" open onClose={close}>
      <StudentDossierForm student={student} pending={update.isPending} error={update.error?.message} onCancel={close} onSave={(input) => update.mutate(input)} />
    </Dialog>
  </>;
}
