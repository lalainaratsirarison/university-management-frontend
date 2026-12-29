import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Badge, DataTable, EmptyState, FilterBar, ListLayout, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockSubjects, subjectTypes, type Subject } from "@university/mocks/teaching/subjectCatalog";
import { useAdmin } from "../../layouts/AdminLayout";

export function SubjectsPage() {
  const { canManageSubjects, canReadCurricula } = useAdmin();
  const [params, setParams] = useSearchParams();
  const subjects = mockSubjects.list();
  const [search, setSearch] = useState("");
  const programs = mockAcademicStructure.list().programs;
  const program = params.get("formation") ?? "";
  const rows = subjects.filter((entry) => (!program || !entry.programId || entry.programId === program)
    && normalizeSearch(entry.id + " " + entry.label).includes(normalizeSearch(search)));
  const columns: Column<Subject>[] = [
    { id: "code", label: "Code", render: ({ id }) => <code>{id}</code> },
    { id: "name", label: "Matière", compare: (a, b) => a.label.localeCompare(b.label, "fr"),
      render: ({ id, label }) => <Link to={id}>{label}</Link> },
    { id: "type", label: "Type", render: ({ type }) => subjectTypes[type] },
    { id: "program", label: "Formation", render: ({ programId }) => programId ? programs.find(({ id }) => id === programId)?.label ?? "—" : "Toutes les formations" },
    { id: "status", label: "Statut", render: ({ archived }) => <Badge variant={archived ? "default" : "success"}>{archived ? "Archivée" : "Active"}</Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Matières"
      action={<div className="ui-inline">
        {canReadCurricula && <Link className="ui-button ui-button--outline" to="/ues">Unités d’enseignement</Link>}
        {canManageSubjects && <Link className="ui-button ui-button--primary" to={"nouveau" + (program ? "?formation=" + program : "")}>
          Nouvelle matière
        </Link>}
      </div>} />
    <FilterBar result={rows.length + (rows.length > 1 ? " matières" : " matière")}
      onReset={search || program ? () => { setSearch(""); setParams({}, { replace: true }); } : undefined}
      search={<SearchInput label="Rechercher une matière" value={search} onChange={(event) => setSearch(event.target.value)} />}>
      <Select label="Formation" value={program} onChange={(event) => setParams(event.target.value ? { formation: event.target.value } : {}, { replace: true })}>
        <option value="">Toutes les formations</option>{programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {rows.length ? <DataTable key={program + search} caption="Matières pédagogiques" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune matière trouvée" />}
    </ListLayout>
  </div>;
}
