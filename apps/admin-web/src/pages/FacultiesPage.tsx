import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Alert, Breadcrumb, Button, Card, EmptyState, PageHeader, SearchInput, Select } from "@university/ui";
import { facultyForProgram, mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field, StructureEditor } from "../features/academic-structure/StructureEditor";
import { StructureCard, UnitStatus } from "../features/academic-structure/StructureDisplay";
import type { Department, NamedUnit } from "@university/mocks/academic-structure/structureModels";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../layouts/AdminLayout";

type Editor = { kind: "faculties"; unit?: NamedUnit } | { kind: "departments"; unit?: Department; facultyId: string };

export function FacultiesPage() {
  const { profile, canEditAcademicStructure } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [editor, setEditor] = useState<Editor>();
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const visible = structure.faculties.filter((faculty) => normalizeSearch([faculty.label, faculty.id,
    ...structure.departments.filter(({ facultyId }) => facultyId === faculty.id).map(({ label }) => label),
  ].join(" ")).includes(normalizeSearch(query)));

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Facultés" }]} />
    <PageHeader title="Facultés et départements" description="Organisez les composantes universitaires et retrouvez leurs formations."
      action={canEditAcademicStructure && <Button onClick={() => setEditor({ kind: "faculties" })}><Plus size={18} /> Nouvelle faculté</Button>} />
    <Card className="ui-panel"><SearchInput label="Rechercher une faculté ou un département" value={query}
      onChange={(event) => setQuery(event.target.value)} /></Card>
    {message && <Alert tone="success">{message}</Alert>}
    <section aria-label="Composantes universitaires" className="admin-structure-grid">
      {visible.map((faculty) => <StructureCard key={faculty.id} title={faculty.label} code={faculty.id.toUpperCase()} archived={faculty.archived}
        actions={<>
          <Link className="ui-button ui-button--outline ui-button--sm" to={"/formations?faculte=" + faculty.id}>Voir les formations</Link>
          {canEditAcademicStructure && <>
            <Button variant="ghost" size="sm" onClick={() => setEditor({ kind: "faculties", unit: faculty })}>Modifier la faculté</Button>
            <Button variant="ghost" size="sm" onClick={() => setEditor({ kind: "departments", facultyId: faculty.id })}>Ajouter un département</Button>
          </>}
        </>}>
        <p className="ui-muted">{structure.programs.filter((program) => facultyForProgram(structure, program.id)?.id === faculty.id).length} formation(s)</p>
        <ul className="admin-structure-list">{structure.departments.filter(({ facultyId }) => facultyId === faculty.id).map((department) =>
          <li key={department.id}><strong>{department.label}</strong> <UnitStatus archived={department.archived} />
            {canEditAcademicStructure && <Button variant="ghost" size="sm" aria-label={"Modifier " + department.label}
              onClick={() => setEditor({ kind: "departments", unit: department, facultyId: faculty.id })}>Modifier</Button>}</li>)}</ul>
      </StructureCard>)}
    </section>
    {!visible.length && <EmptyState title="Aucune faculté trouvée" />}
    {editor && <StructureEditor title={editor.kind === "faculties" ? (editor.unit ? "Modifier la faculté" : "Nouvelle faculté")
      : (editor.unit ? "Modifier le département" : "Nouveau département")} unit={editor.unit} onClose={() => setEditor(undefined)}
      onSave={(data) => {
        setStructure(mockAcademicStructure.saveUnit(editor.kind, {
          code: field(data, "code"), label: field(data, "label"), parent: field(data, "parent"), tutor: "", archived: data.has("archived"),
        }, profile.id, editor.unit?.id));
        setEditor(undefined);
        setMessage("Composante enregistrée.");
      }}>
      {editor.kind === "departments" && <Select name="parent" label="Faculté" defaultValue={editor.facultyId} required>
        {structure.faculties.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
      </Select>}
    </StructureEditor>}
  </div>;
}
