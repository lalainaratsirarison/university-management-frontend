import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Badge, countViews, DataTable, EmptyState, FilterBar, ListLayout, ListPreview, ListViews, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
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
  const filtered = teachers.filter((teacher) => (!department || teacher.departmentId === department) && (!type || teacher.type === type) && normalizeSearch([teacherName(teacher), teacher.email, teacher.id, teacher.specialty].join(" ")).includes(normalizeSearch(search)));
  const rows = filtered.filter((entry) => !status || entry.status === status);
  const [selected, setSelected] = useState<string>();
  const shown = rows.find(({ id }) => id === selected) ?? rows[0];
  const assignmentsOf = ({ id }: Teacher) => current.filter(({ teacherId }) => teacherId === id);
  const departmentOf = ({ departmentId }: Teacher) => departments.find(({ id }) => id === departmentId)?.label ?? "—";
  const subjectsOf = (teacher: Teacher) => [...new Set(assignmentsOf(teacher).map(({ subjectLabel }) => subjectLabel))].join(", ");
  const hoursOf = (teacher: Teacher) => formatHours(assignmentsOf(teacher).reduce((sum, { hours }) => sum + hours, 0));
  const columns: Column<Teacher>[] = [
    { id: "name", label: "Enseignant", compare: (a, b) => a.lastName.localeCompare(b.lastName, "fr"),
      render: (teacher) => <Link to={teacher.id}>{teacherName(teacher)}</Link> },
    { id: "contract", label: "Contrat", render: ({ type }) => teacherTypes[type] },
    { id: "department", label: "Département", render: departmentOf },
    { id: "subjects", label: "Matières affectées", render: (teacher) => subjectsOf(teacher) || "—" },
    { id: "hours", label: "Charge prévue", render: hoursOf },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={teacherStatuses[status].tone}>{teacherStatuses[status].label}</Badge> },
  ];
  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return <div className="ui-list-page">
    <PageHeader title="Gestion des enseignants"
      action={canEditTeachers && <Link className="ui-button ui-button--primary" to="nouveau"><Plus size={18} /> Nouvel enseignant</Link>} />
    <ListViews label="Statut de l’enseignant" value={status} onChange={(value) => filter("statut", value)}
      views={countViews(filtered, teacherStatuses, (entry) => entry.status, "Tous")} />
    <FilterBar result={rows.length + (rows.length > 1 ? " enseignants" : " enseignant")}
      onReset={[...params].length ? () => setParams({}, { replace: true }) : undefined}
      search={<SearchInput label="Rechercher un enseignant" value={search} onChange={(event) => filter("q", event.target.value)} />}>
      <Select label="Département" value={department} onChange={(event) => filter("departement", event.target.value)}>
        <option value="">Tous les départements</option>
        {departments.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </Select>
      <Select label="Type de contrat" value={type} onChange={(event) => filter("type", event.target.value)}>
        <option value="">Tous les contrats</option>{Object.entries(teacherTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
    </FilterBar>
    <ListLayout preview={shown && <ListPreview label="Aperçu de l’enseignant" name={teacherName(shown)} detail={shown.id} facts={[
      ["E-mail", shown.email], ["Téléphone", shown.phone || "Non renseigné"], ["Département", departmentOf(shown)], ["Contrat", teacherTypes[shown.type]],
      ["Matières", subjectsOf(shown) || "Aucune"], ["Affectations ouvertes", assignmentsOf(shown).length], ["Charge prévue", hoursOf(shown)],
      ["Statut", <Badge variant={teacherStatuses[shown.status].tone}>{teacherStatuses[shown.status].label}</Badge>],
    ]} action={<Link to={"/enseignants/" + shown.id} className="ui-button ui-button--outline">Ouvrir la fiche</Link>} />}>
      {rows.length ? <DataTable key={params.toString()} caption="Corps professoral" rows={rows} columns={columns} rowKey={({ id }) => id}
          selected={shown.id} onSelect={({ id }) => setSelected(id)} />
        : <EmptyState title="Aucun enseignant trouvé" />}
    </ListLayout>
  </div>;
}
