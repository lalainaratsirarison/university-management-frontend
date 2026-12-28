import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Breadcrumb, EmptyState, PageHeader, Panel } from "@university/ui";
import { AcademicYearForm } from "../../features/academic-years/AcademicYearForm";
import { mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { useAdmin } from "../../layouts/AdminLayout";

export function AcademicYearEditPage() {
  const { id } = useParams();
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const year = mockAcademicYears.list().find((entry) => entry.id === id);
  if (!year || year.status === "closed" || year.status === "archived") return <EmptyState title="Cette année ne peut pas être modifiée"
    action={<Link to="/annees-universitaires">Revenir aux années</Link>} />;
  const detail = "/annees-universitaires/" + year.id;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Années universitaires", to: "/annees-universitaires" }, { label: year.id, to: detail }, { label: "Modifier" }]} />
    <PageHeader title={"Modifier l’année " + year.id} />
    <Panel title="Dates et informations"><AcademicYearForm year={year} error={error} onSave={(input) => {
      try {
        mockAcademicYears.saveYear(input, profile.id, year.id);
        navigate(detail, { replace: true, state: { message: "Année universitaire modifiée." } });
      } catch (failure) { setError((failure as Error).message); }
    }} /></Panel>
  </div>;
}
