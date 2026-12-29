import { useSearchParams, Link } from "react-router-dom";
import { Badge, countViews, DataTable, EmptyState, FilterBar, ListLayout, ListViews, PageHeader, Select, type Column } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { curriculumStatuses, curriculumTotals, type Curriculum } from "@university/mocks/teaching/curriculumModels";
import { mockCurricula } from "@university/mocks/teaching/mockCurricula";
import { useAdmin } from "../../layouts/AdminLayout";

export function CurriculaPage() {
  const { canEditCurricula } = useAdmin();
  const [params, setParams] = useSearchParams();
  const programId = params.get("formation") ?? "";
  const year = params.get("annee") ?? "";
  const status = params.get("statut") ?? "";
  const filtered = mockCurricula.list().curricula.filter((entry) => (!programId || programId === entry.programId)
    && (!year || year === entry.yearId));
  const rows = filtered.filter((entry) => !status || entry.status === status);
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const columns: Column<Curriculum>[] = [
    { id: "name", label: "Programme", render: (entry) => <div className="ui-item-copy">
      <Link className="admin-curriculum-link" to={entry.id}>{entry.label} · V{entry.version}</Link>
      {entry.label !== entry.programLabel && <small>{entry.programLabel}</small>}</div> },
    { id: "year", label: "Année d’application", render: ({ yearId }) => yearId },
    { id: "credits", label: "Crédits", render: ({ rows }) => curriculumTotals(rows).credits },
    { id: "hours", label: "Volume prévu", render: ({ rows }) => curriculumTotals(rows).hours + " h" },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "published" ? "success" : status === "review" ? "warning" : "default"}>
      {curriculumStatuses[status]}
    </Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Programmes pédagogiques"
      action={canEditCurricula && <Link className="ui-button ui-button--primary" to={"nouveau" + (programId ? "?formation=" + programId : "")}>Nouveau programme</Link>} />
    <ListViews label="Statut du programme" value={status} onChange={(value) => filter("statut", value)}
      views={countViews(filtered, curriculumStatuses, (entry) => entry.status, "Tous")} />
    <FilterBar result={rows.length + (rows.length > 1 ? " versions" : " version")}
      onReset={[...params].length ? () => setParams({}, { replace: true }) : undefined}>
      <Select label="Formation" value={programId} onChange={(event) => filter("formation", event.target.value)}>
        <option value="">Toutes les formations</option>
        {mockAcademicStructure.list().programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </Select>
      <Select label="Année d’application" value={year} onChange={(event) => filter("annee", event.target.value)}>
        <option value="">Toutes les années</option>
        {mockAcademicYears.list().map(({ id }) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      {rows.length ? <DataTable key={params.toString()} caption="Programmes pédagogiques" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune version pour cette sélection" />}
    </ListLayout>
  </div>;
}
