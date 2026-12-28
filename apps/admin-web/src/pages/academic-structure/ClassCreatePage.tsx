import { useNavigate } from "react-router-dom";
import { Breadcrumb, PageHeader, Panel } from "@university/ui";
import { CohortForm } from "../../features/academic-structure/CohortForm";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { useAdmin } from "../../layouts/AdminLayout";

export function ClassCreatePage() {
  const navigate = useNavigate();
  const { profile } = useAdmin();
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Classes", to: "/classes" }, { label: "Nouvelle classe" }]} />
    <PageHeader title="Nouvelle classe" description="Rattachez la classe à une année, une formation et un niveau." />
    <Panel title="Informations de la classe">
      <CohortForm structure={mockAcademicStructure.list()} onCancel={() => navigate("/classes")} onSave={(data) => {
        const cohort = mockAcademicStructure.saveCohort(data, profile.id, 0);
        navigate("/classes/" + cohort.id, { replace: true, state: { created: true } });
      }} />
    </Panel>
  </div>;
}
