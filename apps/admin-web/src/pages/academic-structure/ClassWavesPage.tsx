import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, PageHeader } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { assignmentOccupancy } from "@university/mocks/academic-structure/assignmentCapacity";
import { CapacityEditor } from "../../features/academic-structure/CapacityEditor";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { CapacityMeter, StructureCard } from "../../features/academic-structure/StructureDisplay";
import { canConfigureCohort, type Wave } from "@university/mocks/academic-structure/structureModels";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { useAdmin } from "../../layouts/AdminLayout";

export function ClassWavesPage() {
  const { id } = useParams();
  const { profile, canEditAcademicStructure } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [editor, setEditor] = useState<Wave | "new">();
  const [saved, setSaved] = useState(false);
  const cohort = structure.cohorts.find((entry) => entry.id === id);
  if (!cohort) return <EmptyState title="Classe introuvable" action={<Link to="/classes">Voir les classes</Link>} />;
  const students = mockStudents.list();
  const editable = canEditAcademicStructure && enrollmentYears().includes(cohort.year) && canConfigureCohort(cohort);
  const wave = editor === "new" ? undefined : editor;
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Classes", to: "/classes" }, { label: cohort.label, to: "/classes/" + cohort.id }, { label: "Vagues" }]} />
    <PageHeader title={"Vagues de " + cohort.label} description={cohort.year}
      action={editable && <Button onClick={() => setEditor("new")}>Nouvelle vague</Button>} />
    {saved && <Alert tone="success">Vague enregistrée.</Alert>}
    <section aria-label="Vagues de la classe" className="admin-structure-grid">
      {cohort.waves.map((entry) => <StructureCard key={entry.id} code={entry.id.toUpperCase()} title={entry.label} archived={entry.archived}
        actions={<>
          <Link className="ui-button ui-button--outline ui-button--sm" to={entry.id + "/groupes"}>Voir les groupes</Link>
          {editable && <Button size="sm" variant="ghost" aria-label={"Modifier " + entry.label} onClick={() => setEditor(entry)}>Modifier</Button>}
        </>}>
        <CapacityMeter label={"Occupation · " + entry.label} occupied={assignmentOccupancy(students, cohort, entry)} capacity={entry.capacity} />
        <p className="ui-muted">{entry.groups.length} groupe(s)</p>
      </StructureCard>)}
    </section>
    {!cohort.waves.length && <EmptyState title="Aucune vague pour cette classe" />}
    {editor && <CapacityEditor title={wave ? "Modifier la vague" : "Nouvelle vague"} unit={wave} onClose={() => setEditor(undefined)}
      onSave={(data) => {
        setStructure(mockAcademicStructure.saveWave(cohort.id, data, profile.id,
          wave ? assignmentOccupancy(mockStudents.list(), cohort, wave) : 0, wave?.id));
        setEditor(undefined);
        setSaved(true);
      }} />}
  </div>;
}
