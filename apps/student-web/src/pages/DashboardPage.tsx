import { useState } from "react";
import { CalendarDays, Clock3, FileText, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Badge, Button, Dialog, ItemList, Panel, Select, Textarea } from "@university/ui";
import { AcademicDashboard } from "../../../shared/AcademicDashboard";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { durationMinutes } from "@university/mocks/attendance/attendanceModels";
import { scoreLabel } from "@university/mocks/evaluations/evaluationModels";
import { today } from "@university/mocks/portals/portalWeek";
import { studentAttendance, studentSessions } from "@university/mocks/portals/studentPortal";
import type { Occurrence } from "@university/mocks/scheduling/scheduleModels";
import { attendanceRate } from "@university/mocks/students/models";
import { PublishedGrades } from "../PublishedGrades";
import { plural, studentYear } from "../studentRecords";
import { useStudent } from "../useStudent";

const longDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "UTC" });

function totalDuration(sessions: readonly Occurrence[]) {
  const minutes = sessions.reduce((total, { start, end }) => total + durationMinutes(start, end), 0);
  return Math.floor(minutes / 60) + " h" + (minutes % 60 ? " " + String(minutes % 60).padStart(2, "0") : "") + " au total";
}

function sessionBadge({ status, start, end }: Occurrence, clock: string) {
  if (status === "cancelled") return <Badge variant="danger">Annulée</Badge>;
  if (end <= clock) return <Badge>Terminée</Badge>;
  if (start <= clock) return <Badge variant="warning">En cours</Badge>;
  return status === "moved" ? <Badge variant="warning">Reportée</Badge> : <Badge>À venir</Badge>;
}

export function DashboardPage() {
  const student = useStudent();
  const day = today();
  const clock = new Date().toTimeString().slice(0, 5);
  const year = studentYear(student);
  const sessions = studentSessions(student.id);
  const todaySessions = sessions.filter(({ date }) => date === day);
  const planned = todaySessions.filter(({ status }) => status !== "cancelled");
  const next = sessions.find(({ status, date, end }) => status !== "cancelled" && (date > day || (date === day && end > clock)));
  const { stats, thresholds } = studentAttendance(student.id, year);
  const rate = stats && attendanceRate(stats);
  const belowRate = rate !== null && rate < thresholds.minimumRate;
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return <>
    <AcademicDashboard title={"Bonjour, " + student.name}
      description={planned.length ? "Vous avez " + plural(planned.length, "séance") + (planned.length > 1 ? " prévues" : " prévue") + " aujourd’hui."
        : "Vous n’avez aucune séance prévue aujourd’hui."}
      action={<Button variant="secondary" onClick={() => { setSubmitted(false); setOpen(true); }}><FileText size={18} aria-hidden="true" />Demander un document</Button>}
      context={longDate.format(new Date(day + "T00:00:00Z")) + " · Année " + year}
      sessions={todaySessions.map((entry) => ({ id: entry.id, title: entry.subject,
        description: entry.start + "–" + entry.end + " · " + entry.roomLabel + " · " + entry.teacherName, end: sessionBadge(entry, clock) }))}
      metrics={[
        { label: "Séances aujourd’hui", value: String(planned.length), note: planned.length ? totalDuration(planned) : undefined, icon: Clock3 },
        { label: "Prochaine séance", value: next ? academicDate(next.date) : "—", note: next ? next.start + " · " + next.roomLabel : "Aucune séance à venir",
          icon: CalendarDays },
        rate === null ? { label: "Taux d’assiduité", value: "—", note: "Aucun appel validé pour le moment", icon: ListChecks }
          : { label: "Taux d’assiduité", value: rate + " %", note: belowRate ? "Sous le seuil" : "Seuil respecté",
            tone: belowRate ? "danger" : "success", icon: ListChecks },
      ]}
      feature={next ? <><Badge variant="warning">{next.date === day && next.start <= clock ? "Séance en cours" : "Prochaine séance"} · {academicDate(next.date)} · {next.start}–{next.end}</Badge>
        <h2>{next.subject}</h2><p>{next.activity} · {next.roomLabel} · {next.teacherName}</p>
        <Link to={"/emploi-du-temps?semaine=" + next.date} className="ui-button ui-button--primary"><CalendarDays size={18} aria-hidden="true" />Voir la semaine</Link></>
        : <><h2>Aucune séance à venir</h2>
          <Link to="/emploi-du-temps" className="ui-button ui-button--primary"><CalendarDays size={18} aria-hidden="true" />Voir l’emploi du temps</Link></>}
      secondary={<Panel title="Dernières notes publiées" action={<Link to="/notes">Tout voir</Link>}>
        <PublishedGrades>{(grades) => <ItemList items={grades.slice(0, 3).map(({ evaluation, grade }) => ({
          id: evaluation.id, title: evaluation.title, description: evaluation.subject, end: <Badge>{scoreLabel(grade, evaluation.maxScore)}</Badge>,
        }))} />}</PublishedGrades>
      </Panel>}
    />
    <Dialog open={open} onClose={() => setOpen(false)} title="Demander un document administratif">
      <form className="ui-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <Select label="Type de document" defaultValue="" required><option value="" disabled>Choisir un document</option>
          <option>Certificat de scolarité</option><option>Relevé de notes</option></Select>
        <Textarea label="Précisions" placeholder="Facultatif" />
        {submitted && <Alert>Le formulaire est valide. L’envoi est indisponible dans cet aperçu.</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setOpen(false)}>Fermer</Button>
          <Button type="submit">Vérifier la demande</Button></div>
      </form>
    </Dialog>
  </>;
}
