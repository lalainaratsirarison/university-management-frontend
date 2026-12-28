import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, Dialog, EmptyState, Input, PageHeader, Toggle } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { StructureCard } from "../../features/academic-structure/StructureDisplay";
import { field } from "../../features/academic-structure/StructureEditor";
import type { Level } from "@university/mocks/academic-structure/structureModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function ProgramLevelsPage() {
  const { id } = useParams();
  const { profile, canEditAcademicStructure } = useAdmin();
  const [structure, setStructure] = useState(mockAcademicStructure.list);
  const [editor, setEditor] = useState<Level | "new">();
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const program = structure.programs.find((entry) => entry.id === id);
  if (!program) return <EmptyState title="Formation introuvable" action={<Link to="/formations">Voir les formations</Link>} />;
  const level = editor === "new" ? undefined : editor;
  function open(value: Level | "new") { setSaved(false); setError(""); setEditor(value); }

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Formations", to: "/formations" }, { label: program.label, to: "/formations/" + program.id }, { label: "Niveaux" }]} />
    <PageHeader title="Niveaux de la formation" description={program.label}
      action={canEditAcademicStructure && <Button onClick={() => open("new")}>Ajouter un niveau</Button>} />
    {saved && <Alert tone="success">Niveau enregistré.</Alert>}
    <section className="admin-structure-grid" aria-label="Niveaux académiques">
      {program.levels.map((entry) => <StructureCard key={entry.number} title={entry.label} code={"Niveau " + entry.number} archived={entry.archived}
        actions={<>
          <Link className="ui-button ui-button--outline ui-button--sm" to={"/classes?formation=" + program.id + "&niveau=" + entry.number}>Voir les classes</Link>
          {canEditAcademicStructure && <Button size="sm" variant="ghost" onClick={() => open(entry)}>Modifier</Button>}
        </>} />)}
    </section>
    {!program.levels.length && <EmptyState title="Aucun niveau configuré" />}
    {editor && <Dialog title={level ? "Modifier le niveau" : "Ajouter un niveau"} open onClose={() => setEditor(undefined)}>
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          setStructure(mockAcademicStructure.saveLevel(program.id, {
            number: level?.number ?? Number(field(data, "number")), label: field(data, "label"), archived: data.has("archived"),
          }, profile.id, Boolean(level)));
          setEditor(undefined);
          setSaved(true);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <Input label="Ordre du niveau" name="number" type="number" min={1} max={9} required defaultValue={level?.number} disabled={Boolean(level)} />
        <Input label="Intitulé" name="label" required maxLength={120} defaultValue={level?.label} />
        {level && <Toggle name="archived" defaultChecked={level.archived}>Archivé</Toggle>}
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setEditor(undefined)}>Annuler</Button>
          <Button type="submit">Enregistrer</Button></div>
      </form>
    </Dialog>}
  </div>;
}
