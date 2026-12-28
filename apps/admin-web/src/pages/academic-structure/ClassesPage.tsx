import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { GraduationCap, Plus, Users } from "lucide-react";
import { Breadcrumb, Card, DataTable, EmptyState, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { activeAcademicYear, mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { assignmentOccupancy } from "@university/mocks/academic-structure/assignmentCapacity";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { CapacityMeter, ClassStatus } from "../../features/academic-structure/StructureDisplay";
import { cohortStatuses, type Cohort } from "@university/mocks/academic-structure/structureModels";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { useAdmin } from "../../layouts/AdminLayout";

export function ClassesPage() {
  const { canEditAcademicStructure } = useAdmin();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [structure] = useState(mockAcademicStructure.list);
  const [students] = useState(mockStudents.list);
  const year = params.get("annee") ?? activeAcademicYear() ?? "";
  const program = params.get("formation") ?? "";
  const level = params.get("niveau") ?? "";
  const status = params.get("statut") ?? "";
  const levels = structure.programs.filter(({ id }) => !program || id === program).flatMap((entry) => entry.levels);
  const numbers = [...new Set(levels.map(({ number }) => number))].sort((a, b) => a - b);
  const rows = structure.cohorts.filter((entry) => (!year || entry.year === year) && (!program || entry.programId === program)
    && (!level || entry.level === Number(level)) && (!status || entry.status === status)
    && normalizeSearch(entry.label + " " + entry.code).includes(normalizeSearch(search)));

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    next.set(key, value);
    if (key === "formation") next.delete("niveau");
    setParams(next, { replace: true });
  }

  const columns: Column<Cohort>[] = [
    { id: "name", label: "Classe", compare: (a, b) => a.label.localeCompare(b.label), render: (row) => <Link to={row.id}>{row.label}</Link> },
    { id: "program", label: "Formation", render: ({ programId }) => structure.programs.find(({ id }) => id === programId)?.label },
    { id: "level", label: "Niveau", render: ({ programId, level }) => structure.programs.find(({ id }) => id === programId)?.levels.find(({ number }) => number === level)?.label },
    { id: "year", label: "Année", render: (row) => row.year },
    { id: "waves", label: "Vagues", render: (row) => <Link to={row.id + "/vagues"} aria-label={"Vagues · " + row.label + " · " + row.programId + " · " + row.level}>{row.waves.length}</Link> },
    { id: "capacity", label: "Effectif et capacité", render: (row) => <CapacityMeter label={"Occupation · " + row.label} occupied={assignmentOccupancy(students, row)} capacity={row.capacity} /> },
    { id: "status", label: "Statut", render: (row) => <ClassStatus cohort={row} /> },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Classes" }]} />
    <PageHeader title="Classes" description="Suivez les effectifs et préparez les affectations par formation, niveau et année."
      action={canEditAcademicStructure && <Link className="ui-button ui-button--primary" to="nouvelle"><Plus size={18} /> Nouvelle classe</Link>} />
    <section className="admin-structure-grid" aria-label="Effectifs des classes filtrées">
      <ConfigurationMetric label="Classes affichées" value={String(rows.length)} icon={GraduationCap} tone="ink" />
      <ConfigurationMetric label="Étudiants affectés" value={String(rows.reduce((sum, row) => sum + assignmentOccupancy(students, row), 0))} icon={Users} />
    </section>
    <Card className="ui-panel">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher une classe" value={search} onChange={(event) => setSearch(event.target.value)} />
        <Select label="Année universitaire" value={year} onChange={(event) => filter("annee", event.target.value)}>
          <option value="">Toutes les années</option>
          {mockAcademicYears.list().map(({ id }) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Formation" value={program} onChange={(event) => filter("formation", event.target.value)}>
          <option value="">Toutes les formations</option>
          {structure.programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select label="Niveau" value={level} onChange={(event) => filter("niveau", event.target.value)}>
          <option value="">Tous les niveaux</option>
          {numbers.map((number) => <option key={number} value={number}>{program ? levels.find((entry) => entry.number === number)?.label : "Niveau " + number}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(cohortStatuses).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
        </Select>
      </div>
      {rows.length ? <DataTable key={params.toString() + search} caption="Liste des classes" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucune classe trouvée" />}
    </Card>
  </div>;
}
