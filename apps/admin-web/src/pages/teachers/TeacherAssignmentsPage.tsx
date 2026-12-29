import { useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, Dialog, EmptyState, FilterBar, ListLayout, PageHeader, Select, type Column } from "@university/ui";
import { academicDate, mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { formatHours, teacherName, teachingRoles, type TeacherAssignment } from "@university/mocks/teachers/teacherModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function TeacherAssignmentsPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const [params, setParams] = useSearchParams();
  const { profile, canAssignTeachers, canReadStudents, canReadCurricula } = useAdmin();
  const [data, setData] = useState(mockTeachers.list);
  const [selected, setSelected] = useState<TeacherAssignment>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState(typeof state?.message === "string" ? state.message as string : "");
  const teacher = data.teachers.find((entry) => entry.id === id);
  if (!teacher) return <EmptyState title="Enseignant introuvable" action={<Link to="/enseignants">Voir les enseignants</Link>} />;
  const years = mockAcademicYears.list();
  const cohorts = new Set(mockAcademicStructure.list().cohorts.map(({ id }) => id));
  const closed = (entry: TeacherAssignment) => entry.closedAt || years.some(({ id, status }) => id === entry.yearId
    && (status === "closed" || status === "archived"));
  const filter = params.get("annee") ?? "";
  const assignments = data.assignments.filter(({ teacherId, yearId }) => teacherId === teacher.id && (!filter || yearId === filter));
  const columns: Column<TeacherAssignment>[] = [
    { id: "subject", label: "Matière", render: (entry) => <div className="ui-item-copy"><strong>{entry.subjectLabel}</strong>
      <small>{entry.yearId} · {teachingRoles[entry.role]}</small>
      {entry.curriculum && <small>{canReadCurricula ? <Link to={"/programmes/" + entry.curriculum.id}>Programme V{entry.curriculum.version}</Link>
        : "Programme V" + entry.curriculum.version}</small>}</div> },
    { id: "target", label: "Public", render: (entry) => <div className="ui-item-copy">
      <strong>{entry.programLabel} · {entry.levelLabel}</strong>
      <small>{canReadStudents && cohorts.has(entry.cohortId) ? <Link to={"/classes/" + entry.cohortId}>{entry.cohortLabel}</Link> : entry.cohortLabel}
        {" · "}{entry.waveLabel || "Toute la classe"}</small></div> },
    { id: "period", label: "Période", render: ({ start, end }) => academicDate(start) + " au " + academicDate(end) },
    { id: "hours", label: "Volume prévu", render: ({ hours }) => formatHours(hours) },
    { id: "status", label: "Statut", render: (entry) => <Badge variant={closed(entry) ? "default" : "success"}>{closed(entry) ? "Clôturée" : "Ouverte"}</Badge> },
  ];
  if (canAssignTeachers) columns.push({ id: "action", label: "Action", render: (entry) => !closed(entry) && <Button variant="outline" size="sm"
    aria-label={"Clôturer " + entry.subjectLabel} onClick={() => { setError(""); setSelected(entry); }}>Clôturer</Button> });
  const base = "/enseignants/" + teacher.id;
  return <div className="ui-list-page">
    <Breadcrumb items={[{ label: "Enseignants", to: "/enseignants" }, { label: teacherName(teacher), to: base }, { label: "Affectations" }]} />
    <PageHeader title="Affectations pédagogiques" description={teacherName(teacher)}
      action={canAssignTeachers && teacher.status === "active" && <Link className="ui-button ui-button--primary" to="nouvelle">Nouvelle affectation</Link>} />
    {message && <Alert tone="success">{message}</Alert>}
    <FilterBar result={assignments.length + (assignments.length > 1 ? " affectations" : " affectation")} onReset={filter ? () => setParams({}, { replace: true }) : undefined}>
      <Select label="Année universitaire" value={filter} onChange={(event) => setParams(event.target.value ? { annee: event.target.value } : {}, { replace: true })}>
        <option value="">Toutes les années</option>
        {years.map(({ id }) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {assignments.length ? <DataTable key={filter} caption="Affectations de l’enseignant" rows={assignments} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune affectation pour cette sélection" />}
    </ListLayout>
    {selected && <Dialog title="Clôturer cette affectation ?" open onClose={() => setSelected(undefined)}>
      <p>{selected.subjectLabel} · {selected.cohortLabel} · {selected.yearId}. Cette affectation restera dans l’historique.</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setSelected(undefined)}>Annuler</Button>
        <Button variant="danger" onClick={() => {
          try {
            setData(mockTeachers.closeAssignment(teacher.id, selected.id, profile.id));
            setSelected(undefined);
            setMessage("Affectation clôturée.");
          } catch (failure) { setError((failure as Error).message); }
        }}>Confirmer la clôture</Button></div>
    </Dialog>}
  </div>;
}
