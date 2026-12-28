import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Breadcrumb, EmptyState, PageHeader, Panel, SearchInput, Select } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../academic-structure/StructureEditor";
import { normalizeSearch } from "@university/mocks/roles/models";
import { CatalogForm } from "./CatalogForm";
import type { TeachingUnit } from "@university/mocks/teaching/curriculumModels";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { mockSubjects } from "@university/mocks/teaching/subjectCatalog";

export function UnitEditor({ unit }: { unit?: TeachingUnit }) {
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const [programId, setProgramId] = useState(unit?.programId ?? "");
  const [selected, setSelected] = useState(unit?.subjectIds ?? []);
  const [search, setSearch] = useState("");
  const title = unit ? "Modifier l’unité d’enseignement" : "Nouvelle unité d’enseignement";
  const programs = mockAcademicStructure.list().programs;
  const subjects = mockSubjects.list();
  const eligible = subjects.filter((subject) => (!subject.archived || selected.includes(subject.id))
    && (!programId || !subject.programId || subject.programId === programId || selected.includes(subject.id)));
  const visible = eligible.filter(({ id, label }) => selected.includes(id) || normalizeSearch(id + " " + label).includes(normalizeSearch(search)));

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Unités d’enseignement", to: "/ues" }, { label: title }]} />
    <PageHeader title={title} />
    <Panel title="Identification et éléments constitutifs">
      <CatalogForm entry={unit} back={unit ? "/ues/" + unit.id : "/ues"} action={unit ? "Enregistrer l’UE" : "Créer l’UE"} onSave={(data) => {
        const code = unit?.id ?? field(data, "code").trim().toUpperCase();
        mockCurricula.saveUnit({ id: code, label: field(data, "label"), programId, subjectIds: selected,
          archived: data.has("archived") }, profile.id, unit?.id);
        navigate("/ues/" + code, { replace: true, state: { message: "Unité d’enseignement enregistrée." } });
      }}>
        <Select name="program" label="Formation associée" value={programId} onChange={(event) => setProgramId(event.target.value)}>
          <option value="">Toutes les formations</option>
          {programs.filter(({ id, archived }) => !archived || id === unit?.programId).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <fieldset className="admin-teacher-fieldset"><legend>Éléments constitutifs (EC)</legend>
          <SearchInput label="Filtrer les matières" value={search} onChange={(event) => setSearch(event.target.value)} />
          <p className="ui-muted" role="status">{selected.length} EC sélectionné(s)</p>
          {visible.length ? <ul className="admin-structure-list">{visible.map((subject) => <li key={subject.id}>
            <label className="ui-inline"><input type="checkbox" checked={selected.includes(subject.id)} onChange={(event) =>
              setSelected(event.target.checked ? [...selected, subject.id] : selected.filter((id) => id !== subject.id))} />
              {subject.id} · {subject.label}{subject.archived && " (archivée)"}</label>
          </li>)}</ul> : <EmptyState title="Aucune matière disponible" action={<Link to="/matieres">Voir les matières</Link>} />}
        </fieldset>
      </CatalogForm>
    </Panel>
  </div>;
}
