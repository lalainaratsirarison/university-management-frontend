import { BadgeCheck, ClipboardList, Eye, GraduationCap, Plus } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Avatar, Button, Card, DataTable, EmptyState, PageHeader, SearchInput, Select, type Column } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { ConfigurationMetric } from "../administration/ConfigurationMetric";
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
  const validated = roster.filter(({ enrollment }) => enrollment.status === "active" || enrollment.status === "completed").length;
  const pending = roster.filter(({ enrollment }) => enrollment.status === "pending").length;
  const matches = roster.filter(({ student, enrollment }) =>
    (!faculty || faculties.get(enrollment.faculty)?.id === faculty) && (!status || student.status === status)
    && (!enrollmentStatus || enrollment.status === enrollmentStatus)
    && normalizeSearch([student.name, student.id, student.email, enrollment.program, enrollment.group].join(" ")).includes(search));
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
      render: ({ student }) => <div className="admin-account-person"><Avatar name={student.name} />
        <div><Link to={details(student)}><strong>{student.name}</strong></Link><small className="ui-muted">{student.email}</small></div>
      </div> },
    { id: "number", label: "Matricule", compare: (a, b) => a.student.id.localeCompare(b.student.id),
      render: ({ student }) => <code>{student.id}</code> },
    { id: "program", label: "Faculté et formation", compare: (a, b) => a.enrollment.program.localeCompare(b.enrollment.program, "fr"),
      render: ({ enrollment }) => <div className="ui-item-copy"><strong>{faculties.get(enrollment.faculty)?.label ?? enrollment.program}</strong>
        <small className="ui-muted">{enrollment.program}</small></div> },
    { id: "level", label: "Niveau", render: ({ enrollment }) => enrolledLevel(enrollment) },
    { id: "status", label: "Dossier", render: ({ student }) => <StudentStatusBadge status={student.status} /> },
    { id: "enrollment", label: "Inscription", render: ({ enrollment }) => <EnrollmentStatusBadge status={enrollment.status} /> },
    { id: "action", label: "Fiche", render: ({ student }) => <Link className="ui-button ui-button--ghost ui-button--sm"
      to={details(student)} aria-label={"Voir la fiche de " + student.name}><Eye size={16} aria-hidden="true" /> Voir la fiche</Link> },
  ];

  return <div className="ui-dashboard">
    <PageHeader title="Étudiants et inscriptions" description="Retrouvez un dossier étudiant et consultez ses inscriptions."
      action={canManageEnrollments && <div className="ui-inline">
        <Link to="/etudiants/import" className="ui-button ui-button--outline">Importer un CSV</Link>
        <Link to={"/etudiants/nouveau" + (listSearch ? "?" + listSearch : "")} className="ui-button ui-button--secondary">
          <Plus size={17} aria-hidden="true" /> Nouvel étudiant
        </Link>
      </div>} />
    <section className="ui-metrics admin-configuration-metrics" aria-label={"Indicateurs étudiants " + year}>
      <ConfigurationMetric label="Inscriptions validées" value={String(validated)} detail={year} icon={GraduationCap} tone="ink" />
      <ConfigurationMetric label="Dossiers en attente" value={String(pending)} detail="Inscriptions en attente de validation" icon={ClipboardList} tone="coral" />
      <ConfigurationMetric label="Taux de validation" value={roster.length ? Math.round(validated / roster.length * 100) + " %" : "—"} icon={BadgeCheck} />
    </section>
    <Card className="ui-panel admin-student-filters">
      <div className="ui-inline" role="group" aria-label="Filtrer par faculté">
        <Button variant={faculty ? "outline" : "primary"} aria-pressed={!faculty} size="sm" onClick={() => filter("faculte", "")}>Toutes les facultés</Button>
        {structure.faculties.map((entry) => <Button key={entry.id} variant={faculty === entry.id ? "primary" : "outline"} size="sm"
          aria-pressed={faculty === entry.id} onClick={() => filter("faculte", entry.id)}>{entry.label}</Button>)}
      </div>
      <div className="admin-student-filter-grid">
        <SearchInput label="Rechercher un étudiant" placeholder="Nom, matricule ou formation…" value={query}
          onChange={(event) => filter("q", event.target.value)} />
        <Select label="Année académique" value={year} onChange={(event) => filter("annee", event.target.value === defaultYear ? "" : event.target.value)}>
          {years.map((entry) => <option key={entry}>{entry}</option>)}
        </Select>
        <Select label="Statut du dossier" value={status} onChange={(event) => filter("statut", event.target.value)}>
          <option value="">Tous les dossiers</option>
          {Object.entries(studentStatuses).map(([id, entry]) => <option key={id} value={id}>{entry.label}</option>)}
        </Select>
        <Select label="Statut d’inscription" value={enrollmentStatus} onChange={(event) => filter("inscription", event.target.value)}>
          <option value="">Toutes les inscriptions</option>
          {Object.entries(enrollmentStatuses).map(([id, entry]) => <option key={id} value={id}>{entry.label}</option>)}
        </Select>
      </div>
    </Card>
    <Card className="ui-panel admin-student-table">
      <div className="ui-panel-header">
        <h2>Liste des étudiants</h2><span role="status" className="ui-muted">{matches.length} sur {roster.length} dossiers</span>
      </div>
      {matches.length
        ? <DataTable key={listSearch} caption="Liste des étudiants" columns={columns} rows={matches} rowKey={({ student }) => student.id} pageSize={8} />
        : <EmptyState title="Aucun étudiant trouvé" description="Ajustez la recherche, l’année ou les filtres."
          action={<Button variant="outline" onClick={() => setParams({}, { replace: true })}>Réinitialiser les filtres</Button>} />}
    </Card>
  </div>;
}
