import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, PageHeader, Panel } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { assignmentOccupancy, cohortRoster } from "@university/mocks/academic-structure/assignmentCapacity";
import { CapacityEditor } from "../../features/academic-structure/CapacityEditor";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { CapacityMeter, StructureCard } from "../../features/academic-structure/StructureDisplay";
import { StructureRoster } from "../../features/academic-structure/StructureRoster";
import { canConfigureCohort, type Group } from "@university/mocks/academic-structure/structureModels";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { ClassTeacherAssignments } from "../../features/teachers/ClassTeacherAssignments";
import { useAdmin } from "../../layouts/AdminLayout";

export function WaveGroupsPage() {
  const { id, waveId } = useParams();
  const { profile, canEditAcademicStructure, canReadTeachers } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [editor, setEditor] = useState<Group | "new">();
  const [selected, setSelected] = useState("");
  const [saved, setSaved] = useState(false);
  const cohort = structure.cohorts.find((entry) => entry.id === id);
  const wave = cohort?.waves.find((entry) => entry.id === waveId);
  if (!cohort || !wave) return <EmptyState title="Vague introuvable" action={<Link to="/classes">Voir les classes</Link>} />;
  const editable = canEditAcademicStructure && enrollmentYears().includes(cohort.year) && !wave.archived && canConfigureCohort(cohort);
  const students = mockStudents.list();
  const group = editor === "new" ? undefined : editor;
  const detail = wave.groups.find((entry) => entry.id === selected);
  const wavesPath = "/classes/" + cohort.id + "/vagues";
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Classes", to: "/classes" }, { label: cohort.label, to: "/classes/" + cohort.id },
      { label: "Vagues", to: wavesPath }, { label: wave.label }]} />
    <PageHeader title={"Groupes de " + wave.label} description={cohort.label + " · " + cohort.year}
      action={editable && <Button onClick={() => setEditor("new")}>Nouveau groupe</Button>} />
    {saved && <Alert tone="success">Groupe enregistré.</Alert>}
    <section aria-label="Répartition des groupes" className="admin-structure-grid">
      {wave.groups.map((entry) => <StructureCard key={entry.id} title={entry.label} code={entry.id} archived={entry.archived}
        actions={<>
          <Button variant={detail?.id === entry.id ? "secondary" : "outline"} size="sm" aria-pressed={detail?.id === entry.id}
            aria-label={"Voir les étudiants de " + entry.label} onClick={() => setSelected(detail?.id === entry.id ? "" : entry.id)}>Étudiants</Button>
          {editable && <Button size="sm" variant="ghost" aria-label={"Modifier " + entry.label} onClick={() => setEditor(entry)}>Modifier</Button>}
        </>}>
        <CapacityMeter label={"Occupation · " + entry.label} occupied={assignmentOccupancy(students, cohort, wave, entry)} capacity={entry.capacity} />
      </StructureCard>)}
    </section>
    {!wave.groups.length && <EmptyState title="Aucun groupe dans cette vague" />}
    {detail && <Panel title={"Étudiants · " + detail.label}>
      <StructureRoster students={cohortRoster(students, cohort, wave, detail)} baseline={detail.baseline} />
    </Panel>}
    {canReadTeachers && <ClassTeacherAssignments cohortId={cohort.id} waveId={wave.id} />}
    {editor && <CapacityEditor title={group ? "Modifier le groupe" : "Nouveau groupe"} unit={group} onClose={() => setEditor(undefined)}
      onSave={(data) => {
        setStructure(mockAcademicStructure.saveGroup(cohort.id, wave.id, data, profile.id,
          group ? assignmentOccupancy(mockStudents.list(), cohort, wave, group) : 0, group?.id));
        setEditor(undefined);
        setSaved(true);
      }} />}
  </div>;
}
