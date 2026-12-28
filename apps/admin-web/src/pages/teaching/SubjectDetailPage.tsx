import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, EmptyState, PageHeader, Panel } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { mockSubjects, subjectTypes } from "@university/mocks/teaching/subjectCatalog";
import { useAdmin } from "../../layouts/AdminLayout";

export function SubjectDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { canManageSubjects, canReadCurricula } = useAdmin();
  const subject = mockSubjects.list().find((item) => item.id === id);
  if (!subject) return <EmptyState title="Matière introuvable" action={<Link to="/matieres">Voir les matières</Link>} />;
  const program = mockAcademicStructure.list().programs.find(({ id }) => id === subject.programId);
  const units = canReadCurricula ? mockCurricula.list().units.filter(({ subjectIds }) => subjectIds.includes(subject.id)) : [];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Matières", to: "/matieres" }, { label: subject.label }]} />
    <PageHeader title={subject.label} description={subject.id + " · " + subjectTypes[subject.type]}
      action={canManageSubjects && <Link className="ui-button ui-button--outline" to="modifier">Modifier la matière</Link>} />
    {state?.message && <Alert tone="success">{state.message}</Alert>}
    <Panel title="Informations de la matière">
      <div className="ui-inline"><Badge variant={subject.archived ? "default" : "success"}>{subject.archived ? "Archivée" : "Active"}</Badge>
        <span>{program?.label ?? "Toutes les formations"}</span></div>
      {subject.description && <p>{subject.description}</p>}
    </Panel>
    {canReadCurricula && <Panel title="Unités d’enseignement associées">
      {units.length ? <ul className="admin-structure-list">{units.map((entry) => <li key={entry.id}><Link to={"/ues/" + entry.id}>{entry.label}</Link></li>)}</ul>
        : <EmptyState title="Aucune UE associée" />}
    </Panel>}
  </div>;
}
