import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select } from "@university/ui";
import { mockAcademicStructure } from "@university/mocks/academic-structure/mockAcademicStructure";
import { field } from "../../features/academic-structure/StructureEditor";
import { enrollmentYears, mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { assignableCohorts, assignmentSubjects, mockTeachers } from "@university/mocks/teachers/mockTeachers";
import { teacherName, teachingRoles, type TeacherAssignmentInput } from "@university/mocks/teachers/teacherModels";
import { publishedCurriculum } from "@university/mocks/teaching/mockCurricula";
import { useAdmin } from "../../layouts/AdminLayout";

export function TeacherAssignmentCreatePage() {
  const { id } = useParams();
  const { profile, canManageSubjects, canReadCurricula } = useAdmin();
  const navigate = useNavigate();
  const [structure] = useState(mockAcademicStructure.list);
  const [yearId, setYearId] = useState(() => enrollmentYears()[0] ?? "");
  const [programId, setProgramId] = useState("");
  const [cohortId, setCohortId] = useState("");
  const [error, setError] = useState("");
  const teacher = mockTeachers.list().teachers.find((entry) => entry.id === id);
  if (!teacher) return <EmptyState title="Enseignant introuvable" action={<Link to="/enseignants">Voir les enseignants</Link>} />;
  const base = "/enseignants/" + teacher.id;
  if (teacher.status !== "active") return <EmptyState title="Cet enseignant ne peut pas recevoir d’affectation"
    description="Une fiche active est nécessaire pour enregistrer une nouvelle affectation."
    action={<Link to={base + "/affectations"}>Revenir aux affectations</Link>} />;
  const years = enrollmentYears();
  const year = mockAcademicYears.list().find(({ id }) => id === yearId);
  const cohorts = assignableCohorts(structure, [yearId]);
  const programs = structure.programs.filter(({ id }) => cohorts.some((entry) => entry.programId === id));
  const program = programs.find(({ id }) => id === programId);
  const classes = cohorts.filter((entry) => entry.programId === programId);
  const cohort = classes.find(({ id }) => id === cohortId);
  const subjects = cohort ? assignmentSubjects(cohort) : [];
  const curriculum = cohort && publishedCurriculum(cohort.programId, cohort.year);

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Enseignants", to: "/enseignants" }, { label: teacherName(teacher), to: base },
      { label: "Affectations", to: base + "/affectations" }, { label: "Nouvelle affectation" }]} />
    <PageHeader title="Nouvelle affectation pédagogique" description={teacherName(teacher)} />
    <Panel title="Public, matière et volume horaire">
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        try {
          mockTeachers.addAssignment(teacher.id, { cohortId, waveId: field(data, "wave"), subjectId: field(data, "subject"),
            start: field(data, "start"), end: field(data, "end"), hours: Number(field(data, "hours")),
            role: field(data, "role") as TeacherAssignmentInput["role"] }, profile.id);
          navigate(base + "/affectations?annee=" + encodeURIComponent(yearId), { replace: true, state: { message: "Affectation pédagogique créée." } });
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <div className="admin-settings-fields">
          <Select label="Année universitaire" value={yearId} required onChange={(event) => { setYearId(event.target.value); setProgramId(""); setCohortId(""); }}>
            {!years.length && <option value="">Aucune année ouverte</option>}
            {years.map((id) => <option key={id}>{id}</option>)}
          </Select>
          <Select label="Formation" value={programId} required onChange={(event) => { setProgramId(event.target.value); setCohortId(""); }}>
            <option value="">{programs.length ? "Choisir une formation" : "Aucune formation avec une classe ouverte"}</option>
            {programs.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </Select>
          <Select label="Classe" value={cohortId} required onChange={(event) => setCohortId(event.target.value)}>
            <option value="">Choisir une classe</option>
            {classes.map(({ id, label, level }) => <option key={id} value={id}>{label} · {program?.levels.find(({ number }) => level === number)?.label}</option>)}
          </Select>
          <Select key={"wave-" + cohortId} label="Vague" name="wave">
            <option value="">Toute la classe</option>
            {cohort?.waves.filter(({ archived }) => !archived).map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </Select>
          <Select key={"subject-" + cohortId} label="Matière" name="subject" required>
            <option value="">{cohort && !subjects.length ? "Aucune matière active pour ce niveau" : "Choisir une matière"}</option>
            {subjects.map(({ id, label }) => <option key={id} value={id}>{id} · {label}</option>)}
          </Select>
          <Select label="Rôle pédagogique" name="role">
            {Object.entries(teachingRoles).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </Select>
        </div>
        {curriculum && canReadCurricula && <p className="ui-muted">
          Matières du <Link to={"/programmes/" + curriculum.id}>programme V{curriculum.version}</Link> pour le niveau choisi.
        </p>}
        {cohort && !curriculum && !subjects.length && canManageSubjects && <Link to={"/matieres?formation=" + cohort.programId}>Configurer les matières de la formation</Link>}
        <div className="admin-settings-fields">
          <Input key={yearId + "-start"} label="Date de début" name="start" type="date" defaultValue={year?.start} min={year?.start} max={year?.end} required />
          <Input key={yearId + "-end"} label="Date de fin" name="end" type="date" defaultValue={year?.end} min={year?.start} max={year?.end} required />
          <Input label="Volume prévu (heures)" name="hours" type="number" min={0.5} max={999} step={0.5} required />
        </div>
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-dialog-actions"><Link className="ui-button ui-button--outline" to={base + "/affectations"}>Annuler</Link>
          <Button type="submit" disabled={!cohort || !subjects.length}>Enregistrer l’affectation</Button></div>
      </form>
    </Panel>
  </div>;
}
