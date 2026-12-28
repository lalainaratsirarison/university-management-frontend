import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, EmptyState, PageHeader, Panel } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { mockSubjects, subjectTypes } from "@university/mocks/teaching/subjectCatalog";
import { useAdmin } from "../../layouts/AdminLayout";

export function UnitDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { canEditCurricula, canReadTeachers } = useAdmin();
  const data = mockCurricula.list();
  const unit = data.units.find((entry) => entry.id === id);
  if (!unit) return <EmptyState title="Unité d’enseignement introuvable" action={<Link to="/ues">Voir les UE</Link>} />;
  const program = mockAcademicStructure.list().programs.find(({ id }) => id === unit.programId);
  const subjects = mockSubjects.list();
  const usage = data.curricula.filter(({ rows }) => rows.some(({ unitId }) => unitId === unit.id));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Unités d’enseignement", to: "/ues" }, { label: unit.label }]} />
    <PageHeader title={unit.label} description={unit.id + " · " + (program?.label ?? "Toutes les formations")}
      action={canEditCurricula && <Link className="ui-button ui-button--outline" to="modifier">Modifier l’UE</Link>} />
    {state?.message && <Alert tone="success">{state.message}</Alert>}
    <Panel title="Éléments constitutifs" action={<Badge variant={unit.archived ? "default" : "success"}>{unit.archived ? "Archivée" : "Active"}</Badge>}>
      {unit.subjectIds.length ? <ul className="admin-structure-list">{unit.subjectIds.map((id) => {
        const subject = subjects.find((item) => item.id === id);
        return <li key={id}><div className="ui-item-copy">
          <strong>{subject && canReadTeachers ? <Link to={"/matieres/" + id}>{subject.label}</Link> : subject?.label ?? id}</strong>
          <small>{id}{subject && " · " + subjectTypes[subject.type]}</small>
        </div>{subject?.archived && <Badge>Archivée</Badge>}</li>;
      })}</ul> : <EmptyState title="Aucun EC dans cette unité" />}
    </Panel>
    <Panel title="Versions de programme qui utilisent cette unité">
      {usage.length ? <ul className="admin-structure-list">{usage.map((entry) => <li key={entry.id}>
        <Link to={"/programmes/" + entry.id}>{entry.label} · V{entry.version} · {entry.yearId}</Link>
      </li>)}</ul> : <EmptyState title="Aucun programme associé" />}
    </Panel>
  </div>;
}
