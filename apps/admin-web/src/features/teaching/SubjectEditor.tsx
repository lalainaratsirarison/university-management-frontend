import { useNavigate } from "react-router-dom";
import { Breadcrumb, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../academic-structure/StructureEditor";
import { useAdmin } from "../../layouts/AdminLayout";
import { CatalogForm } from "./CatalogForm";
import { mockSubjects, subjectTypes, type Subject } from "@university/mocks/teaching/subjectCatalog";

export function SubjectEditor({ subject, initialProgram = "" }: { subject?: Subject; initialProgram?: string }) {
  const navigate = useNavigate();
  const { profile } = useAdmin();
  const programs = mockAcademicStructure.list().programs;
  const title = subject ? "Modifier la matière" : "Nouvelle matière";
  const back = subject ? "/matieres/" + subject.id : "/matieres";
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Matières", to: "/matieres" }, { label: title }]} />
    <PageHeader title={title} />
    <Panel title="Informations de la matière">
      <CatalogForm entry={subject} back={back} action={subject ? "Enregistrer la matière" : "Créer la matière"} onSave={(data) => {
        const code = subject?.id ?? field(data, "code").trim().toUpperCase();
        mockSubjects.save({ id: code, label: field(data, "label"), programId: field(data, "program"),
          description: field(data, "description"), type: field(data, "type") as Subject["type"],
          archived: data.has("archived") }, profile.id, subject?.id);
        navigate("/matieres/" + code, { replace: true, state: { message: "Matière enregistrée." } });
      }}>
        <div className="admin-settings-fields">
          <Select label="Formation associée" name="program" defaultValue={subject?.programId ?? initialProgram}>
            <option value="">Toutes les formations</option>
            {programs.filter(({ id, archived }) => !archived || id === subject?.programId).map(({ id, label }) =>
              <option key={id} value={id}>{label}</option>)}
          </Select>
          <Select label="Type de matière" name="type" defaultValue={subject?.type ?? "course"}>
            {Object.entries(subjectTypes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </Select>
        </div>
        <Textarea label="Description" name="description" defaultValue={subject?.description} rows={3} maxLength={500} />
      </CatalogForm>
    </Panel>
  </div>;
}
