import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, Dialog, EmptyState, PageHeader, Panel } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { assignmentOccupancy, cohortRoster } from "@university/mocks/academic-structure/assignmentCapacity";
import { CohortForm } from "../../features/academic-structure/CohortForm";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { CapacityMeter, ClassStatus } from "../../features/academic-structure/StructureDisplay";
import { StructureRoster } from "../../features/academic-structure/StructureRoster";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { ClassTeacherAssignments } from "../../features/teachers/ClassTeacherAssignments";
import { useAdmin } from "../../layouts/AdminLayout";

export function ClassDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { profile, canEditAcademicStructure, canReadTeachers, canReadOffers, canReadSchedule } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState(state?.created ? "Classe créée." : "");
  const cohort = structure.cohorts.find((entry) => entry.id === id);
  if (!cohort) return <EmptyState title="Classe introuvable" action={<Link to="/classes">Voir les classes</Link>} />;
  const students = mockStudents.list();
  const roster = cohortRoster(students, cohort);
  const occupied = assignmentOccupancy(students, cohort);
  const program = structure.programs.find(({ id }) => id === cohort.programId);
  const level = program?.levels.find(({ number }) => number === cohort.level);
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Classes", to: "/classes" }, { label: cohort.label }]} />
    <PageHeader title={cohort.label} description={[program?.label, level?.label, cohort.year].filter(Boolean).join(" · ")}
      action={<div className="ui-inline">
        {canEditAcademicStructure && enrollmentYears().includes(cohort.year) &&
          <Button variant="outline" onClick={() => setEditing(true)}>Modifier la classe</Button>}
        <Link className="ui-button ui-button--primary" to="vagues">Voir les vagues</Link>
        {canReadOffers && <Link className="ui-button ui-button--outline" to={"/enseignements?classe=" + cohort.id}>Voir les enseignements</Link>}
        {canReadSchedule && <Link className="ui-button ui-button--outline" to={"/emploi-du-temps?annee=" + encodeURIComponent(cohort.year) + "&classe=" + cohort.id}>Voir le planning</Link>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Informations de la classe">
      <dl className="admin-record-values">
        <div><dt>Code</dt><dd>{cohort.code}</dd></div>
        <div><dt>Statut</dt><dd><ClassStatus cohort={cohort} /></dd></div>
        <div><dt>Créneau</dt><dd>{cohort.schedule || "À définir"}</dd></div>
        <div><dt>Vagues</dt><dd>{cohort.waves.length}</dd></div>
      </dl>
      <CapacityMeter label="Occupation de la classe" occupied={occupied} capacity={cohort.capacity} />
    </Panel>
    <Panel title="Étudiants de la classe"><StructureRoster students={roster} baseline={occupied - roster.length} /></Panel>
    {canReadTeachers && <ClassTeacherAssignments cohortId={cohort.id} />}
    {editing && <Dialog title="Modifier la classe" open onClose={() => setEditing(false)}>
      <CohortForm structure={structure} cohort={cohort} onCancel={() => setEditing(false)} onSave={(data) => {
        mockAcademicStructure.saveCohort(data, profile.id, assignmentOccupancy(mockStudents.list(), cohort), cohort.id);
        setStructure(mockAcademicStructure.list());
        setEditing(false);
        setMessage("Classe mise à jour.");
      }} />
    </Dialog>}
  </div>;
}
