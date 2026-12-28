import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, GraduationCap, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Avatar, Badge, Button, Card, PageHeader, Panel, Progress, Select } from "@university/ui";
import { useAdmin } from "../../layouts/AdminLayout";
import { facultyForProgram, mockAcademicStructure, programsForEnrollment } from "@university/mocks/academic-structure/mockAcademicStructure";
import type { Program } from "@university/mocks/academic-structure/structureModels";
import { availableSeats, enrollmentBlock, enrollmentYears, type EnrollmentDraft } from "@university/mocks/students/annualEnrollment";
import type { Student } from "@university/mocks/students/models";
import { mockStudents, studentsKey } from "@university/mocks/students/mockStudents";

const steps = ["Année universitaire", "Formation", "Niveau", "Classe, vague et groupe", "Validation"];

function createDraft(programs: Program[], student?: Student): EnrollmentDraft {
  const years = enrollmentYears();
  const pending = student?.enrollments.find(({ year, status }) => status === "pending" && years.includes(year));
  const enrollment = pending ?? student?.enrollments.find(({ year }) => year === years[0]);
  const year = pending?.year ?? years.find((candidate) => !student || !enrollmentBlock(student, candidate)) ?? years[0] ?? "";
  const program = programs.find(({ id }) => id === enrollment?.faculty) ?? programs[0];
  const levels = program?.levels.filter(({ archived }) => !archived) ?? [];
  const level = levels.find(({ number }) => number === enrollment?.level) ?? levels[0];
  return { studentId: student?.id ?? "", year, faculty: program?.id ?? "", level: level?.number ?? 0,
    classId: "", waveId: "", groupId: "" };
}

export function EnrollmentWizard({ students, initialStudentId }: { students: readonly Student[]; initialStudentId: string }) {
  const { profile, canManageEnrollments } = useAdmin();
  const client = useQueryClient();
  const [step, setStep] = useState(0);
  const [structure] = useState(mockAcademicStructure.list);
  const programs = programsForEnrollment(structure);
  const [draft, setDraft] = useState(() => createDraft(programs, students.find(({ id }) => id === initialStudentId)));
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const focusStep = useRef(false);
  useEffect(() => {
    if (!focusStep.current) return;
    focusStep.current = false;
    heading.current?.focus();
  }, [step]);
  const years = enrollmentYears();
  const student = students.find(({ id }) => id === draft.studentId);
  const program = programs.find(({ id }) => id === draft.faculty);
  const levels = program?.levels.filter(({ archived }) => !archived) ?? [];
  const level = levels.find(({ number }) => number === draft.level);
  const classes = structure.cohorts.filter((entry) => entry.status === "active" && entry.year === draft.year
    && entry.programId === draft.faculty && entry.level === draft.level);
  const assignedClass = classes.find(({ code }) => code === draft.classId) ?? classes[0];
  const waves = assignedClass?.waves.filter(({ archived }) => !archived) ?? [];
  const wave = waves.find(({ id }) => id === draft.waveId) ?? waves[0];
  const groups = wave?.groups.filter(({ archived }) => !archived) ?? [];
  const group = groups.find(({ id }) => id === draft.groupId);
  const assignment = { ...draft, classId: assignedClass?.code ?? "", waveId: wave?.id ?? "" };
  const seats = availableSeats(students, structure, assignment);
  const blocked = student ? enrollmentBlock(student, draft.year) : null;
  const pendingRecord = student?.enrollments.some(({ year, status }) => year === draft.year && status === "pending");
  const confirm = useMutation({
    mutationFn: (input: EnrollmentDraft) => {
      if (!canManageEnrollments) throw new Error("Vous ne disposez pas du droit de valider une inscription.");
      return mockStudents.confirmEnrollment(input, profile.id);
    },
    onSuccess: async () => { await client.invalidateQueries({ queryKey: studentsKey }); },
  });

  function change(update: Partial<EnrollmentDraft>) {
    setError("");
    confirm.reset();
    setDraft((previous) => ({ ...previous, ...update }));
  }

  function go(nextStep: number) {
    setError("");
    confirm.reset();
    focusStep.current = nextStep !== step;
    setStep(nextStep);
  }

  function next() {
    if (!years.includes(draft.year)) { setError("Sélectionnez une année ouverte aux inscriptions."); return; }
    if (!student) { setError("Sélectionnez un étudiant."); return; }
    if (blocked) { setError(blocked); return; }
    if (step >= 1 && !program) { setError("Sélectionnez une formation ouverte aux inscriptions."); return; }
    if (step >= 2 && !level) { setError("Sélectionnez un niveau actif."); return; }
    if (step >= 3 && (!group || seats < 1)) { setError("Sélectionnez un groupe de TD qui dispose de places."); return; }
    if (step === 4) confirm.mutate(assignment);
    else go(step + 1);
  }

  return <div className="ui-dashboard">
    <PageHeader title="Inscription annuelle" description="Choisissez l’année et l’affectation pédagogique, puis validez l’inscription du dossier étudiant." />
    <Card className="admin-enrollment-steps">
      <ol aria-label="Étapes de l’inscription">
        {steps.map((label, index) => <li key={label} aria-current={!confirm.isSuccess && step === index ? "step" : undefined}
          data-done={confirm.isSuccess || index < step || undefined}>
          <span>{confirm.isSuccess || index < step ? <Check size={18} aria-hidden="true" /> : index + 1}</span>
          <strong>{label}</strong>
        </li>)}
      </ol>
    </Card>
    {student && <Card tone="ink" className="admin-enrollment-student">
      <Avatar name={student.name} />
      <div className="ui-item-copy"><strong>{student.name}</strong><small>{student.id}</small></div>
      <div className="ui-inline">
        <Badge variant="warning">{draft.year}</Badge>{program && <Badge>{program.label}</Badge>}{level && <Badge>{level.label}</Badge>}
      </div>
    </Card>}
    {confirm.isSuccess ? <Panel title="Inscription annuelle validée">
      <Alert tone="success">{student?.name} est inscrit pour l’année {confirm.data.year}, dans le groupe {confirm.data.group}.</Alert>
      <div className="ui-inline">
        <Link to={"/etudiants/" + draft.studentId} className="ui-button ui-button--outline">Voir la fiche étudiante</Link>
        <Link to={"/historique-academique?etudiant=" + draft.studentId} className="ui-button ui-button--primary">Voir l’historique académique</Link>
        <Button variant="ghost" onClick={() => { setDraft(createDraft(programs)); go(0); }}>Nouvelle inscription</Button>
      </div>
    </Panel> : <div className="admin-enrollment-grid">
      <Card className="ui-panel">
        <h2 tabIndex={-1} ref={heading}>{step === 3 ? "Affectation pédagogique" : steps[step]}</h2>
        <form className="ui-form" onSubmit={(event) => { event.preventDefault(); if (!confirm.isPending) next(); }}>
          {step === 0 && <>
            <Select label="Étudiant" value={draft.studentId} required onChange={(event) =>
              change(createDraft(programs, students.find(({ id }) => id === event.target.value)))}>
              <option value="">Choisir un dossier</option>
              {students.map(({ id, name }) => <option value={id} key={id}>{name} · {id}</option>)}
            </Select>
            <Select label="Année universitaire" value={draft.year} onChange={(event) => change({ year: event.target.value, groupId: "" })}>
              {!years.length && <option value="">Aucune année ouverte</option>}
              {years.map((year) => <option key={year}>{year}</option>)}
            </Select>
            {blocked && <p className="ui-muted">{blocked}</p>}
            {pendingRecord && <p className="ui-muted">L’inscription en attente sera complétée avec cette affectation.</p>}
          </>}
          {step === 1 && <Select label="Formation" value={draft.faculty} onChange={(event) => {
            const choice = programs.find(({ id }) => id === event.target.value);
            change({ faculty: event.target.value, level: choice?.levels.find(({ archived }) => !archived)?.number ?? 0, classId: "", waveId: "", groupId: "" });
          }}>
            {!programs.length && <option value="">Aucune formation active</option>}
            {programs.map(({ id, label }) => <option key={id} value={id}>{label} · {facultyForProgram(structure, id)?.label}</option>)}
          </Select>}
          {step === 2 && <Select label="Niveau" value={draft.level} onChange={(event) => change({ level: Number(event.target.value), groupId: "" })}>
            {levels.map(({ number, label }) => <option key={number} value={number}>{label}</option>)}
          </Select>}
          {step === 3 && <>
            <div className="ui-stack">
              <h3>Classe</h3>
              <div className="admin-enrollment-options" role="group" aria-label="Classe">
                {classes.map((entry) => <Button key={entry.id} variant={assignedClass?.id === entry.id ? "secondary" : "outline"}
                  aria-pressed={assignedClass?.id === entry.id} onClick={() => change({ classId: entry.code, waveId: "", groupId: "" })}>
                  <strong>{entry.label}</strong><small>{entry.schedule || level?.label}</small>
                </Button>)}
              </div>
            </div>
            {!classes.length && <p>Aucune classe active pour cette année, cette formation et ce niveau. <Link to="/classes">Voir les classes</Link></p>}
            <Select label="Vague d’inscription" value={wave?.id ?? ""} disabled={!waves.length} onChange={(event) => change({ waveId: event.target.value, groupId: "" })}>
              {!waves.length && <option value="">Aucune vague active</option>}
              {waves.map((entry) => <option value={entry.id} key={entry.id}>{entry.label}</option>)}
            </Select>
            <div className="ui-stack">
              <h3>Groupe de TD</h3>
              <div className="admin-enrollment-options" role="group" aria-label="Groupe de TD">
                {groups.map((entry) => {
                  const free = availableSeats(students, structure, { ...assignment, groupId: entry.id });
                  return <Button key={entry.id} variant={draft.groupId === entry.id ? "secondary" : "outline"} disabled={!free}
                    aria-pressed={draft.groupId === entry.id} onClick={() => change({ groupId: entry.id })}>
                    <strong>{entry.label}</strong><small>{free ? free + " places libres" : "Complet"}</small>
                  </Button>;
                })}
              </div>
              {wave && !groups.length && <p>Aucun groupe actif dans cette vague.</p>}
            </div>
          </>}
          {step === 4 && <div className="ui-stack">
            <p>Validez l’affectation de <strong>{student?.name}</strong> pour l’année <strong>{draft.year}</strong>.</p>
            <p>{program?.label} · {level?.label} · {assignedClass?.label} · {wave?.label} · {group?.label}</p>
            <p className="ui-muted">Le matricule et les inscriptions des autres années sont conservés.</p>
          </div>}
          {(error || confirm.error) && <Alert tone="danger">{error || confirm.error?.message}</Alert>}
          <div className="admin-enrollment-actions">
            {step > 0 && <Button variant="outline" disabled={confirm.isPending} onClick={() => go(step - 1)}><ArrowLeft size={17} aria-hidden="true" /> Précédent</Button>}
            <Button type="submit" variant="secondary" isLoading={confirm.isPending}>
              {step === 4 ? "Valider l’inscription" : step === 3 ? "Continuer vers la validation" : "Continuer"}
              {step < 4 && <ArrowRight size={17} aria-hidden="true" />}
            </Button>
          </div>
        </form>
      </Card>
      <div className="ui-dashboard">
        {step >= 3 && <Card tone="coral" className="ui-panel admin-enrollment-capacity">
          <div className="ui-panel-header"><h2>Capacité restante</h2><Users size={20} aria-hidden="true" /></div>
          {group ? <>
            <strong role="status">{seats} / {group.capacity} places libres</strong>
            <Progress label="Places libres dans le groupe choisi" value={seats} max={group.capacity} />
          </> : <p>Choisissez un groupe de TD pour afficher sa capacité.</p>}
        </Card>}
        <Panel title="Résumé de l’affectation" action={<GraduationCap size={20} aria-hidden="true" />}>
          <dl className="admin-record-values">
            <div><dt>Classe</dt><dd>{step >= 3 ? assignedClass?.label : "—"}</dd></div>
            <div><dt>Vague</dt><dd>{step >= 3 ? wave?.label : "—"}</dd></div>
            <div><dt>Groupe de TD</dt><dd>{group?.id ?? "—"}</dd></div>
          </dl>
        </Panel>
      </div>
    </div>}
  </div>;
}
