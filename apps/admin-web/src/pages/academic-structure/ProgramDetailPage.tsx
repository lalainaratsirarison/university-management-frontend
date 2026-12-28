import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, PageHeader, Panel } from "@university/ui";
import { facultyForProgram, mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { ProgramEditor } from "../../features/academic-structure/ProgramEditor";
import { UnitStatus } from "../../features/academic-structure/StructureDisplay";
import { useAdmin } from "../../layouts/AdminLayout";

export function ProgramDetailPage() {
  const { id } = useParams();
  const { profile, canEditAcademicStructure, canReadCurricula } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [editor, setEditor] = useState(false);
  const [saved, setSaved] = useState(false);
  const program = structure.programs.find((entry) => entry.id === id);
  if (!program) return <EmptyState title="Formation introuvable" action={<Link to="/formations">Voir les formations</Link>} />;
  const department = structure.departments.find(({ id }) => id === program.departmentId);
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Formations", to: "/formations" }, { label: program.label }]} />
    <PageHeader title={program.label} description={facultyForProgram(structure, program.id)?.label + " · " + department?.label}
      action={canEditAcademicStructure && <Button variant="outline" onClick={() => setEditor(true)}>Modifier la formation</Button>} />
    {saved && <Alert tone="success">Formation mise à jour.</Alert>}
    <Panel title="Informations pédagogiques">
      <dl className="admin-record-values">
        <div><dt>Code</dt><dd>{program.id.toUpperCase()}</dd></div>
        <div><dt>Statut</dt><dd><UnitStatus archived={program.archived} /></dd></div>
        <div><dt>Responsable pédagogique</dt><dd>{program.tutor || "À attribuer"}</dd></div>
        <div><dt>Niveaux</dt><dd>{program.levels.length}</dd></div>
      </dl>
      <div className="ui-inline">
        <Link className="ui-button ui-button--primary" to="niveaux">Voir les niveaux</Link>
        <Link className="ui-button ui-button--outline" to={"/classes?formation=" + program.id}>Voir les classes</Link>
        {canReadCurricula && <Link className="ui-button ui-button--outline" to={"/programmes?formation=" + program.id}>Voir les programmes pédagogiques</Link>}
      </div>
    </Panel>
    {editor && <ProgramEditor structure={structure} program={program} actorId={profile.id} onClose={() => setEditor(false)}
      onSave={(next) => { setStructure(next); setEditor(false); setSaved(true); }} />}
  </div>;
}
