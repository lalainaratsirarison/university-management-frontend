import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { Dialog } from "@university/ui";
import { StudentDossierForm } from "../features/students/StudentDossierForm";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";
import type { NewStudent } from "@university/mocks/students/studentInputs";
import { useAdmin } from "../layouts/AdminLayout";
import { StudentsPage } from "./StudentsPage";

export function StudentCreatePage() {
  const { profile } = useAdmin();
  const { search } = useLocation();
  const navigate = useNavigate();
  const client = useQueryClient();
  const create = useMutation({
    mutationFn: (input: NewStudent) => mockStudents.create(input, profile.id),
    onSuccess: async (student) => {
      await client.invalidateQueries({ queryKey: studentsKey });
      navigate("/etudiants/" + student.id + search, { replace: true, state: { studentNotice: "Dossier étudiant créé." } });
    },
  });
  const close = () => { if (!create.isPending) navigate("/etudiants" + search, { replace: true }); };
  return <>
    <StudentsPage />
    <Dialog title="Nouvel étudiant" open onClose={close}>
      <StudentDossierForm pending={create.isPending} error={create.error?.message} onCancel={close} onSave={(input) => create.mutate(input)} />
    </Dialog>
  </>;
}
