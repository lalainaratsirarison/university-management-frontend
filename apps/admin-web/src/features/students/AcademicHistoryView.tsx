import { useState } from "react";
import { ArrowRight, CalendarDays, GraduationCap, Printer, Users } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Avatar, Badge, Breadcrumb, Button, Card, Dialog, EmptyState, PageHeader, Panel, Select } from "@university/ui";
import { academicEvents, cumulativeAverage, type AcademicEvent } from "@university/mocks/students/buildAcademicHistory";
import { activeAcademicYear } from "@university/mocks/academic-years/mockAcademicYears";
import { enrolledLevel, studentDate, studentNumber, type Student } from "@university/mocks/students/models";
import { EnrollmentStatusBadge } from "./StudentBadges";

function EventDetails({ event }: { event: AcademicEvent }) {
  const { enrollment } = event;
  return <dl className="admin-record-values">
    <div><dt>Date</dt><dd>{studentDate.format(new Date(event.date))}</dd></div>
    <div><dt>Année</dt><dd>{enrollment.year}</dd></div>
    <div><dt>Formation</dt><dd>{enrollment.program} · {enrolledLevel(enrollment)}</dd></div>
    {event.kind === "admission" ? <div><dt>Décision</dt><dd>Admis</dd></div> :
      <div><dt>Statut de l’inscription</dt><dd><EnrollmentStatusBadge status={enrollment.status} /></dd></div>}
    {event.kind === "enrollment" && <>
      {enrollment.assignment && <div><dt>Affectation</dt><dd>{enrollment.assignment.classLabel ?? "Classe " + enrollment.assignment.classId}
        {" · "}{enrollment.assignment.waveLabel ?? (enrollment.assignment.waveId === "main" ? "Vague 1 – Septembre" : "Vague 2 – Octobre")}</dd></div>}
      <div><dt>Groupe</dt><dd>{enrollment.group ?? "À attribuer"}</dd></div>
    </>}
    {event.kind === "result" && enrollment.result && <>
      <div><dt>Moyenne annuelle</dt><dd>{studentNumber.format(enrollment.result.average)} / 20</dd></div>
      <div><dt>Crédits ECTS validés</dt><dd>{enrollment.result.credits} / 60</dd></div>
    </>}
  </dl>;
}

export function AcademicHistory({ students }: { students: readonly Student[] }) {
  const [params, setParams] = useSearchParams();
  const [selectedEvent, setSelectedEvent] = useState<AcademicEvent>();
  const requestedId = params.get("etudiant");
  const student = requestedId ? students.find(({ id }) => id === requestedId) : students[0];
  const events = student ? academicEvents(student) : [];
  const years = [...new Set(events.map(({ year }) => year))];
  const selectedYear = params.get("annee") ?? "";
  const filteredYears = selectedYear ? years.filter((year) => year === selectedYear) : years;
  const average = student ? cumulativeAverage(student.enrollments) : null;
  const lastResult = events.find(({ kind }) => kind === "result")?.enrollment.result;
  const current = student?.enrollments.find(({ year }) => year === activeAcademicYear());
  const admission = events.find(({ kind }) => kind === "admission");
  const credits = student?.enrollments.reduce((total, item) => total + (item.result?.credits ?? 0), 0) ?? 0;

  function chooseStudent(id: string) {
    setSelectedEvent(undefined);
    setParams({ etudiant: id }, { replace: true });
  }

  function filterYear(year: string) {
    const next = new URLSearchParams(params);
    if (year) next.set("annee", year);
    else next.delete("annee");
    setParams(next, { replace: true });
  }

  return <div className="ui-dashboard admin-history-print">
    <Breadcrumb items={[{ label: "Scolarité" }, { label: "Étudiants", to: "/etudiants" }, { label: "Historique académique" }]} />
    <PageHeader title="Historique académique" description="Consultez les inscriptions et les validations d’année par ordre chronologique."
      action={student && <Button className="admin-history-control" variant="secondary" onClick={() => window.print()}>
        <Printer size={17} aria-hidden="true" /> Imprimer le parcours
      </Button>} />
    <Card className="ui-panel admin-history-control">
      <Select label="Étudiant" value={student?.id ?? ""} onChange={(event) => chooseStudent(event.target.value)}>
        {!student && <option value="" disabled>Choisir un dossier</option>}
        {students.map(({ id, name }) => <option key={id} value={id}>{name} · {id}</option>)}
      </Select>
    </Card>
    {student ? <div className="admin-history-grid">
      <div className="ui-dashboard">
        <Card tone="ink" className="ui-panel">
          <div className="ui-inline"><Avatar name={student.name} /><div className="ui-item-copy"><h2>{student.name}</h2><small>{student.id}</small></div></div>
          <dl className="admin-history-metrics">
            <div><dt>Moyenne cumulée</dt><dd>{average === null ? "—" : studentNumber.format(average) + " / 20"}</dd></div>
            <div><dt>Crédits des années validées</dt><dd>{credits} / 180</dd></div>
          </dl>
        </Card>
        <Panel title="Repères du dossier">
          <dl className="admin-record-values">
            <div><dt><GraduationCap size={16} aria-hidden="true" /> Dernière validation</dt><dd>{lastResult ? studentDate.format(new Date(lastResult.date)) : "—"}</dd></div>
            <div><dt><Users size={16} aria-hidden="true" /> Groupe actuel</dt><dd>{current?.group ?? "—"}</dd></div>
            <div><dt><CalendarDays size={16} aria-hidden="true" /> Admission</dt><dd>{admission ? studentDate.format(new Date(admission.date)) : "—"}</dd></div>
          </dl>
          <Link to={"/etudiants/" + student.id} className="admin-history-control">Voir la fiche étudiante</Link>
        </Panel>
      </div>
      <div className="ui-dashboard admin-history-content">
        <Card className="ui-panel admin-history-control">
          <div className="ui-inline" role="group" aria-label="Filtrer par année académique">
            <Button size="sm" variant={selectedYear ? "outline" : "primary"} aria-pressed={!selectedYear} onClick={() => filterYear("")}>Toutes les années</Button>
            {years.map((year) => <Button key={year} size="sm" variant={selectedYear === year ? "primary" : "outline"} aria-pressed={selectedYear === year}
              onClick={() => filterYear(year)}>{year}</Button>)}
          </div>
        </Card>
        <span role="status" className="ui-visually-hidden">{events.filter(({ year }) => filteredYears.includes(year)).length} événements</span>
        {filteredYears.length ? filteredYears.map((year) => <section key={year} className="admin-academic-year" aria-label={"Parcours " + year}>
          <h2><Badge>{year}</Badge></h2>
          <ol className="admin-history-events">
            {events.filter((event) => event.year === year).map((event) => <li key={event.id} data-kind={event.kind}>
              <Card className="ui-panel admin-history-event">
                <div className="ui-panel-header">
                  <time dateTime={event.date}>{studentDate.format(new Date(event.date))}</time>
                  <Badge variant={event.kind === "result" ? "warning" : event.kind === "enrollment" ? "coral" : "default"}>{event.label}</Badge>
                </div>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <div className="admin-history-control">
                  <Button size="sm" variant="ghost" aria-label={"Voir le détail · " + event.title + " · " + event.year}
                    onClick={() => setSelectedEvent(event)}>Voir le détail <ArrowRight size={16} aria-hidden="true" /></Button>
                </div>
              </Card>
            </li>)}
          </ol>
        </section>) : <EmptyState title="Aucun événement pour cette année"
          action={<Button variant="outline" onClick={() => filterYear("")}>Afficher toutes les années</Button>} />}
      </div>
    </div> : <EmptyState title="Étudiant introuvable" description="Choisissez un dossier pour consulter son parcours." />}
    <Dialog title={selectedEvent?.title ?? "Détail de l’événement"} open={Boolean(selectedEvent)} onClose={() => setSelectedEvent(undefined)}>
      {selectedEvent && <EventDetails event={selectedEvent} />}
    </Dialog>
  </div>;
}
