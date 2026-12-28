import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import { Alert, Breadcrumb, Button, Card, DataTable, EmptyState, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { facultyForProgram, mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { ProgramEditor } from "../../features/academic-structure/ProgramEditor";
import { UnitStatus } from "../../features/academic-structure/StructureDisplay";
import type { Program } from "@university/mocks/academic-structure/structureModels";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function ProgramsPage() {
  const { profile, canEditAcademicStructure } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [params, setParams] = useSearchParams();
  const faculty = params.get("faculte") ?? "";
  const [search, setSearch] = useState("");
  const [editor, setEditor] = useState(false);
  const [message, setMessage] = useState("");
  const rows = structure.programs.filter((program) => (!faculty || facultyForProgram(structure, program.id)?.id === faculty)
    && normalizeSearch(program.id + " " + program.label).includes(normalizeSearch(search)));
  const columns: Column<Program>[] = [
    { id: "label", label: "Formation", render: (program) => <Link to={program.id}>{program.label}</Link>,
      compare: (a, b) => a.label.localeCompare(b.label, "fr") },
    { id: "code", label: "Code", render: ({ id }) => <code>{id.toUpperCase()}</code> },
    { id: "faculty", label: "Faculté", render: ({ id }) => facultyForProgram(structure, id)?.label ?? "—" },
    { id: "levels", label: "Niveaux", render: ({ levels }) => levels.length },
    { id: "status", label: "Statut", render: (program) => <UnitStatus archived={program.archived} /> },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Formations" }]} />
    <PageHeader title="Formations" description="Consultez le catalogue des formations et configurez leurs niveaux."
      action={canEditAcademicStructure && <Button onClick={() => setEditor(true)}><Plus size={18} /> Nouvelle formation</Button>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Card className="ui-panel">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher une formation" value={search} onChange={(event) => setSearch(event.target.value)} />
        <Select label="Faculté" value={faculty} onChange={(event) => setParams(event.target.value ? { faculte: event.target.value } : {}, { replace: true })}>
          <option value="">Toutes les facultés</option>
          {structure.faculties.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </Select>
      </div>
      {rows.length ? <DataTable key={faculty + search} caption="Catalogue des formations" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune formation trouvée" />}
    </Card>
    {editor && <ProgramEditor structure={structure} actorId={profile.id} onClose={() => setEditor(false)}
      onSave={(next) => { setStructure(next); setEditor(false); setMessage("Formation enregistrée."); }} />}
  </div>;
}
