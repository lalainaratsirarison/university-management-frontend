import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Breadcrumb, PageHeader, Panel } from "@university/ui";
import { AcademicYearForm } from "../../features/academic-years/AcademicYearForm";
import { mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { useAdmin } from "../../layouts/AdminLayout";

export function AcademicYearCreatePage() {
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Années universitaires", to: "/annees-universitaires" }, { label: "Nouvelle année" }]} />
    <PageHeader title="Nouvelle année universitaire" description="Les dates déterminent le libellé de l’année. Vous pourrez ensuite ajouter ses périodes." />
    <Panel title="Dates et informations"><AcademicYearForm error={error} onSave={(input) => {
      try {
        const year = mockAcademicYears.saveYear(input, profile.id);
        navigate("/annees-universitaires/" + year.id, { replace: true, state: { message: "Année universitaire créée." } });
      } catch (failure) { setError((failure as Error).message); }
    }} /></Panel>
  </div>;
}
