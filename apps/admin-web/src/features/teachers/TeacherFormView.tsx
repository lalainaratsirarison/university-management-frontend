import { useNavigate } from "react-router-dom";
import { Breadcrumb, PageHeader, Panel } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { TeacherForm } from "./TeacherForm";
import { teacherName, type Teacher } from "@university/mocks/teachers/teacherModels";

export function TeacherFormView({ teacher }: { teacher?: Teacher }) {
  const navigate = useNavigate();
  const { accounts, profile, canReadAccounts } = useAdmin();
  const availableAccounts = canReadAccounts ? accounts : [];
  const directory = "/enseignants";
  const destination = teacher ? directory + "/" + teacher.id : directory;
  const title = teacher ? "Modifier la fiche de " + teacherName(teacher) : "Nouvel enseignant";
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Enseignants", to: directory }, { label: title }]} />
    <PageHeader title={title} />
    <Panel title="Dossier enseignant">
      <TeacherForm teacher={teacher} teachers={mockTeachers.list().teachers} accounts={availableAccounts} canLinkAccount={canReadAccounts}
        onCancel={() => navigate(destination)}
        onSave={(input) => {
          const saved = mockTeachers.saveTeacher(input, availableAccounts, profile.id, teacher?.id);
          navigate(directory + "/" + saved.id, { replace: true, state: { message: teacher ? "Fiche mise à jour." : "Fiche enseignant créée." } });
        }} />
    </Panel>
  </div>;
}
