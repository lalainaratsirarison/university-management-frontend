import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockAcademicStructure, programsForEnrollment } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../../features/academic-structure/StructureEditor";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { useAdmin } from "../../layouts/AdminLayout";

export function CurriculumCreatePage() {
  const [params] = useSearchParams();
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const source = mockCurricula.list().curricula.find(({ id }) => id === params.get("source"));
  const programs = programsForEnrollment(mockAcademicStructure.list());
  const years = enrollmentYears();
  const title = source ? "Dupliquer le programme" : "Nouveau programme pédagogique";
  if (params.has("source") && !source) return <EmptyState title="Version d’origine introuvable" action={<Link to="/programmes">Voir les programmes</Link>} />;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Programmes pédagogiques", to: "/programmes" }, { label: title }]} />
    <PageHeader title={title} description={source ? source.label + " · Version " + source.version : "Choisissez la formation et l’année d’application de la version."} />
    <Panel title="Identification de la version">
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          const saved = mockCurricula.create({ programId: source?.programId ?? field(data, "program"),
            yearId: field(data, "year"), label: field(data, "label"), description: field(data, "description"), sourceId: source?.id }, profile.id);
          navigate("/programmes/" + saved.id, { replace: true, state: { message: "Version brouillon créée." } });
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <div className="admin-settings-fields">
          <Select label="Formation" name="program" defaultValue={source?.programId ?? params.get("formation") ?? ""} disabled={Boolean(source)} required>
            <option value="">Choisir une formation</option>
            {programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </Select>
          <Select label="Année d’application" name="year" defaultValue={source && years.includes(source.yearId) ? source.yearId : years[0] ?? ""} required>
            {!years.length && <option value="">Aucune année ouverte</option>}
            {years.map((year) => <option key={year}>{year}</option>)}
          </Select>
        </div>
        <Input label="Intitulé" name="label" defaultValue={source?.label} maxLength={120} required />
        <Textarea label="Description" name="description" defaultValue={source?.description} maxLength={500} rows={3} />
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Link className="ui-button ui-button--outline" to={source ? "/programmes/" + source.id : "/programmes"}>Annuler</Link>
          <Button type="submit" disabled={!years.length || !programs.length}>{source ? "Créer la copie" : "Créer le brouillon"}</Button></div>
      </form>
    </Panel>
  </div>;
}
