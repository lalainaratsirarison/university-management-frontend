import { useSearchParams, Link } from "react-router-dom";
import { Badge, Breadcrumb, DataTable, EmptyState, PageHeader, Panel, Select, type Column } from "@university/ui";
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
  const rows = mockCurricula.list().curricula.filter((entry) => (!programId || programId === entry.programId)
    && (!year || year === entry.yearId) && (!status || status === entry.status));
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
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Programmes pédagogiques" }]} />
    <PageHeader title="Programmes pédagogiques" description="Retrouvez les versions des programmes par formation et année d’application."
      action={canEditCurricula && <Link className="ui-button ui-button--primary" to={"nouveau" + (programId ? "?formation=" + programId : "")}>Nouveau programme</Link>} />
    <Panel title="Versions des programmes">
      <div className="admin-settings-fields">
        <Select label="Formation" value={programId} onChange={(event) => filter("formation", event.target.value)}>
          <option value="">Toutes les formations</option>
          {mockAcademicStructure.list().programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select label="Année d’application" value={year} onChange={(event) => filter("annee", event.target.value)}>
          <option value="">Toutes les années</option>
          {mockAcademicYears.list().map(({ id }) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(curriculumStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
      </div>
      {rows.length ? <DataTable key={params.toString()} caption="Programmes pédagogiques" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune version pour cette sélection" />}
    </Panel>
  </div>;
}
