import { useSearchParams, Link } from "react-router-dom";
import { BookOpen, GraduationCap, Plus, UserRound } from "lucide-react";
import { Avatar, Badge, Breadcrumb, Card, DataTable, EmptyState, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { formatHours, teacherName, teacherStatuses, teacherTypes, type Teacher } from "@university/mocks/teachers/teacherModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function TeachersPage() {
  const { canEditTeachers } = useAdmin();
  const { teachers, assignments } = mockTeachers.list();
  const { departments } = mockAcademicStructure.list();
  const currentYear = activeAcademicYear();
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const department = params.get("departement") ?? "";
  const type = params.get("type") ?? "";
  const status = params.get("statut") ?? "";
  const current = assignments.filter((entry) => entry.yearId === currentYear && !entry.closedAt);
  const rows = teachers.filter((teacher) => (!department || teacher.departmentId === department) && (!type || teacher.type === type)
    && (!status || teacher.status === status) && normalizeSearch([teacherName(teacher), teacher.email, teacher.id, teacher.specialty].join(" ")).includes(normalizeSearch(search)));
  const columns: Column<Teacher>[] = [
    { id: "name", label: "Enseignant", compare: (a, b) => a.lastName.localeCompare(b.lastName, "fr"),
      render: (teacher) => <div className="admin-account-person"><Avatar name={teacherName(teacher)} /><div className="ui-item-copy">
        <Link to={teacher.id}><strong>{teacherName(teacher)}</strong></Link><small>{teacher.id} · {teacherTypes[teacher.type]}</small>
      </div></div> },
    { id: "department", label: "Département", render: ({ departmentId }) => departments.find(({ id }) => id === departmentId)?.label ?? "—" },
    { id: "subjects", label: "Matières affectées", render: ({ id }) => [...new Set(current.filter(({ teacherId }) => teacherId === id)
      .map(({ subjectLabel }) => subjectLabel))].join(", ") || "—" },
    { id: "hours", label: "Charge prévue", render: ({ id }) => formatHours(current.filter(({ teacherId }) => teacherId === id)
      .reduce((sum, { hours }) => sum + hours, 0)) },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={teacherStatuses[status].tone}>{teacherStatuses[status].label}</Badge> },
  ];
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Enseignants" }]} />
    <PageHeader title="Gestion des enseignants" description="Retrouvez les dossiers, les matières affectées et la charge prévue."
      action={canEditTeachers && <Link className="ui-button ui-button--primary" to="nouveau"><Plus size={18} /> Nouvel enseignant</Link>} />
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs enseignants">
      <ConfigurationMetric label="Corps professoral" value={String(teachers.length)} icon={GraduationCap} tone="ink" />
      <ConfigurationMetric label="Enseignants actifs" value={String(teachers.filter(({ status }) => status === "active").length)} icon={UserRound} />
      <ConfigurationMetric label="Affectations ouvertes" value={String(current.length)} detail={currentYear ?? "Aucune année en cours"} icon={BookOpen} />
    </section>
    <Card className="ui-panel">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher un enseignant" value={search} onChange={(event) => filter("q", event.target.value)} />
        <Select label="Département" value={department} onChange={(event) => filter("departement", event.target.value)}>
          <option value="">Tous les départements</option>
          {departments.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </Select>
        <Select label="Type de contrat" value={type} onChange={(event) => filter("type", event.target.value)}>
          <option value="">Tous les contrats</option>{Object.entries(teacherTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(teacherStatuses).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
        </Select>
      </div>
      {rows.length ? <DataTable key={params.toString()} caption="Corps professoral" rows={rows} columns={columns} rowKey={({ id }) => id} />
        : <EmptyState title="Aucun enseignant trouvé" />}
    </Card>
  </div>;
}
