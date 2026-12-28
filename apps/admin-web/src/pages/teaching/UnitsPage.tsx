import { useState } from "react";
import { Link } from "react-router-dom";
import { Breadcrumb, Card, EmptyState, PageHeader, SearchInput, Select } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { StructureCard } from "../../features/academic-structure/StructureDisplay";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { mockSubjects } from "@university/mocks/teaching/subjectCatalog";
import { useAdmin } from "../../layouts/AdminLayout";

export function UnitsPage() {
  const { canEditCurricula } = useAdmin();
  const { units } = mockCurricula.list();
  const programs = mockAcademicStructure.list().programs;
  const subjects = mockSubjects.list();
  const [search, setSearch] = useState("");
  const [program, setProgram] = useState("");
  const visible = units.filter((entry) => (!program || !entry.programId || entry.programId === program)
    && normalizeSearch(entry.id + " " + entry.label).includes(normalizeSearch(search)));

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Unités d’enseignement" }]} />
    <PageHeader title="Unités d’enseignement" description="Regroupez les matières en éléments constitutifs réutilisables dans les programmes."
      action={canEditCurricula && <Link className="ui-button ui-button--primary" to="nouvelle">Nouvelle UE</Link>} />
    <Card className="ui-panel admin-settings-fields">
      <SearchInput label="Rechercher une UE" value={search} onChange={(event) => setSearch(event.target.value)} />
      <Select label="Formation" value={program} onChange={(event) => setProgram(event.target.value)}>
        <option value="">Toutes les formations</option>
        {programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </Select>
    </Card>
    {visible.length ? <section className="admin-structure-grid" aria-label="Catalogue des UE">
      {visible.map((unit) => <StructureCard key={unit.id} code={unit.id} title={unit.label} archived={unit.archived}
        actions={<Link className="ui-button ui-button--outline" to={unit.id}>Ouvrir l’UE</Link>}>
        <p className="ui-muted">{programs.find(({ id }) => id === unit.programId)?.label ?? "Toutes les formations"}</p>
        {unit.subjectIds.length > 0 && <ul className="admin-structure-list">{unit.subjectIds.slice(0, 4).map((id) =>
          <li key={id}>{subjects.find((item) => item.id === id)?.label ?? id}</li>)}</ul>}
        {unit.subjectIds.length > 4 && <p>{unit.subjectIds.length - 4} autre(s) EC</p>}
      </StructureCard>)}
    </section> : <EmptyState title="Aucune UE trouvée" />}
  </div>;
}
