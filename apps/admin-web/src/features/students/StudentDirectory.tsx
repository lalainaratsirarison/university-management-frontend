import { useState } from "react";
import { Plus } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { DataTable, EmptyState, FilterBar, ListLayout, ListPreview, ListViews, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { normalizeSearch } from "@university/mocks/roles/models";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import { facultyForProgram, mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { currentAcademicYear, enrolledLevel, enrollmentStatuses, studentStatuses, type Enrollment, type Student } from "@university/mocks/students/models";
import { EnrollmentStatusBadge, StudentStatusBadge } from "./StudentBadges";

type StudentRow = { student: Student; enrollment: Enrollment };

export function StudentDirectory({ students }: { students: readonly Student[] }) {
  const { canManageEnrollments } = useAdmin();
  const [params, setParams] = useSearchParams();
  const structure = mockAcademicStructure.list();
  const faculties = new Map(structure.programs.map(({ id }) => [id, facultyForProgram(structure, id)]));
  const defaultYear = activeAcademicYear() ?? currentAcademicYear;
  const years = [...new Set([defaultYear, ...students.flatMap(({ enrollments }) => enrollments.map(({ year }) => year))])].sort().reverse();
  const requestedYear = params.get("annee");
  const year = requestedYear && years.includes(requestedYear) ? requestedYear : defaultYear;
  const faculty = params.get("faculte") ?? "";
  const status = params.get("statut") ?? "";
  const enrollmentStatus = params.get("inscription") ?? "";
  const query = params.get("q") ?? "";
  const search = normalizeSearch(query);
  const roster = students.flatMap((student) => student.enrollments.filter((enrollment) => enrollment.year === year)
    .map((enrollment) => ({ student, enrollment })));
  // Les vues comptent ce qu’elles afficheraient avec les autres filtres.
  const filtered = roster.filter(({ student, enrollment }) =>
    (!faculty || faculties.get(enrollment.faculty)?.id === faculty) && (!status || student.status === status)
    && normalizeSearch([student.name, student.id, student.email, enrollment.program, enrollment.group].join(" ")).includes(search));
  const matches = filtered.filter(({ enrollment }) => !enrollmentStatus || enrollment.status === enrollmentStatus);
  const [selected, setSelected] = useState<string>();
  const shown = matches.find(({ student }) => student.id === selected) ?? matches[0];
  const listSearch = params.toString();

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  function details(student: Student) {
    return { pathname: "/etudiants/" + encodeURIComponent(student.id), search: listSearch ? "?" + listSearch : "" };
  }

  const columns: Column<StudentRow>[] = [
    { id: "name", label: "Étudiant", compare: (a, b) => a.student.name.localeCompare(b.student.name, "fr"),
      render: ({ student }) => <Link to={details(student)}>{student.name}</Link> },
    { id: "number", label: "Matricule", compare: (a, b) => a.student.id.localeCompare(b.student.id), render: ({ student }) => student.id },
    { id: "program", label: "Formation", compare: (a, b) => a.enrollment.program.localeCompare(b.enrollment.program, "fr"),
      render: ({ enrollment }) => enrollment.program },
    { id: "level", label: "Niveau", render: ({ enrollment }) => enrolledLevel(enrollment) },
    { id: "status", label: "Dossier", render: ({ student }) => <StudentStatusBadge status={student.status} /> },
    { id: "enrollment", label: "Inscription", render: ({ enrollment }) => <EnrollmentStatusBadge status={enrollment.status} /> },
  ];

  return <div className="ui-list-page">
    <PageHeader title="Étudiants et inscriptions" action={canManageEnrollments && <div className="ui-inline">
      <Link to="/etudiants/import" className="ui-button ui-button--outline">Importer un CSV</Link>
      <Link to={"/etudiants/nouveau" + (listSearch ? "?" + listSearch : "")} className="ui-button ui-button--primary">
        <Plus size={17} aria-hidden="true" /> Nouvel étudiant
      </Link>
    </div>} />
    <ListViews label="Statut d’inscription" value={enrollmentStatus} onChange={(value) => filter("inscription", value)}
      views={[{ id: "", label: "Toutes", count: filtered.length }, ...Object.entries(enrollmentStatuses).map(([id, { label }]) =>
        ({ id, label, count: filtered.filter(({ enrollment }) => enrollment.status === id).length }))]} />
    <FilterBar result={matches.length + (matches.length > 1 ? " dossiers" : " dossier")} onReset={listSearch ? () => setParams({}, { replace: true }) : undefined}
      search={<SearchInput label="Rechercher un étudiant" placeholder="Nom, matricule ou formation…" value={query}
        onChange={(event) => filter("q", event.target.value)} />}>
      <Select label="Faculté" value={faculty} onChange={(event) => filter("faculte", event.target.value)}>
        <option value="">Toutes les facultés</option>
        {structure.faculties.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
      </Select>
      <Select label="Statut du dossier" value={status} onChange={(event) => filter("statut", event.target.value)}>
        <option value="">Tous les dossiers</option>
        {Object.entries(studentStatuses).map(([id, entry]) => <option key={id} value={id}>{entry.label}</option>)}
      </Select>
      <Select label="Année académique" value={year} onChange={(event) => filter("annee", event.target.value === defaultYear ? "" : event.target.value)}>
        {years.map((entry) => <option key={entry}>{entry}</option>)}
      </Select>
    </FilterBar>
    <ListLayout preview={shown && <ListPreview label="Aperçu du dossier" name={shown.student.name} detail={shown.student.id}
      facts={[
        ["Formation", shown.enrollment.program], ["Faculté", faculties.get(shown.enrollment.faculty)?.label ?? "Non renseignée"],
        ["Niveau", enrolledLevel(shown.enrollment)], ["Groupe", shown.enrollment.group ?? "Non affecté"],
        ["Dossier", <StudentStatusBadge status={shown.student.status} />], ["Inscription", <EnrollmentStatusBadge status={shown.enrollment.status} />],
        ["E-mail", shown.student.email], ["Téléphone", shown.student.phone ?? "Non renseigné"],
      ]}
      action={<Link to={details(shown.student)} className="ui-button ui-button--outline">Ouvrir le dossier</Link>} />}>
      {matches.length
        ? <DataTable key={listSearch} caption="Liste des étudiants" columns={columns} rows={matches} rowKey={({ student }) => student.id}
          selected={shown.student.id} onSelect={({ student }) => setSelected(student.id)} />
        : <EmptyState title="Aucun étudiant trouvé" description="Ajustez la recherche, l’année ou les filtres." />}
    </ListLayout>
  </div>;
}
