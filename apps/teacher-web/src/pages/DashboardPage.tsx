import { useState } from "react";
import { CalendarDays, ClipboardCheck, Clock3, ListChecks, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Badge, Button, Dialog, EmptyState, Input, ItemList, Panel, Textarea } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { durationMinutes, sheetStatuses } from "@university/mocks/attendance/attendanceModels";
import { evaluationStatuses } from "@university/mocks/evaluations/evaluationModels";
import { today } from "@university/mocks/portals/portalWeek";
import { teacherEvaluations } from "@university/mocks/portals/teacherPortal";
import { teacherName } from "@university/mocks/teachers/teacherModels";
import { AcademicDashboard } from "../../../shared/AcademicDashboard";
import { isLive, teacherCalls, type TeacherCall } from "../teacherCalls";
import { useTeacher } from "../useTeacher";

function longDate(day: string) {
  const text = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "UTC" }).format(new Date(day + "T00:00:00Z"));
  return text[0].toUpperCase() + text.slice(1);
}

function duration(minutes: number) {
  const rest = minutes % 60;
  return Math.floor(minutes / 60) + " h" + (rest ? " " + String(rest).padStart(2, "0") : "");
}

function callItem({ occurrence, status, maintained }: TeacherCall, withDate: boolean) {
  return {
    id: occurrence.id, title: occurrence.subject,
    description: [...(withDate ? [academicDate(occurrence.date)] : []), occurrence.start + "–" + occurrence.end, occurrence.roomLabel].join(" · "),
    end: <div className="ui-stack">
      {maintained ? <Badge>{sheetStatuses[status]}</Badge> : <Badge variant="danger">Annulée</Badge>}
      {maintained && <Link to={"/presences/seances/" + occurrence.id} aria-label={"Ouvrir la feuille d’appel · " + occurrence.subject}>Feuille d’appel</Link>}
    </div>,
  };
}

export function DashboardPage() {
  const teacher = useTeacher();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const now = new Date();
  const time = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  const day = today();
  const calls = teacherCalls(teacher.id);
  const daily = calls.filter(({ occurrence }) => occurrence.date === day);
  const maintained = daily.filter((call) => call.maintained);
  const next = calls.find(({ occurrence, maintained }) => maintained
    && (occurrence.date > day || (occurrence.date === day && occurrence.end > time)))?.occurrence;
  const running = next?.date === day && next.start <= time;
  const live = calls.filter(isLive);
  const late = calls.filter(({ occurrence, status }) => status === "planned" && occurrence.date < day);
  // Un brouillon n’attend des notes qu’une fois l’évaluation passée.
  const evaluations = teacherEvaluations(teacher.id)
    .filter(({ status, date }) => status === "entry" || (status === "draft" && date <= day));
  return <>
    <AcademicDashboard title={"Bonjour, " + teacherName(teacher)}
      description="Retrouvez vos séances du jour, vos appels et vos notes à saisir."
      action={<Button variant="secondary" onClick={() => { setSubmitted(false); setOpen(true); }}><Plus size={18} aria-hidden="true" />Nouvelle annonce</Button>}
      context={longDate(day)} sessions={daily.map((call) => callItem(call, false))}
      metrics={[
        { label: "Séances aujourd’hui", value: String(maintained.length), icon: Clock3, note: maintained.length
          ? duration(maintained.reduce((sum, { occurrence }) => sum + durationMinutes(occurrence.start, occurrence.end), 0)) + " au total" : undefined },
        { label: running ? "Séance en cours" : "Prochaine séance", value: next ? academicDate(next.date) : "Aucune",
          note: next && next.start + " · " + next.roomLabel, icon: CalendarDays },
        { label: "Appels à clôturer", value: String(live.length), tone: live.length ? "warning" : undefined, icon: ClipboardCheck },
        { label: "Évaluations à saisir", value: String(evaluations.length), tone: evaluations.length ? "coral" : undefined, icon: ListChecks },
      ]}
      feature={next ? <><Badge variant="warning">{running ? "Séance en cours" : "Prochaine séance"}</Badge><h2>{next.subject}</h2>
        <p>{[longDate(next.date), next.start + "–" + next.end, next.roomLabel, ...next.targets.map(({ label }) => label)].join(" · ")}</p>
        <Link to={"/presences/seances/" + next.id} className="ui-button ui-button--primary"><ClipboardCheck size={18} aria-hidden="true" />Feuille d’appel</Link></>
        : <><h2>Aucune séance à venir</h2><p>Le planning publié ne contient pas d’autre séance pour vous.</p>
          <Link to="/emploi-du-temps" className="ui-button ui-button--primary"><CalendarDays size={18} aria-hidden="true" />Voir l’emploi du temps</Link></>}
      secondary={<>
        <Panel title="Appels à terminer" action={<Link to="/presences">Tout voir</Link>}>
          {live.length + late.length ? <ItemList items={[...live, ...late].map((call) => callItem(call, true))} />
            : <EmptyState title="Aucun appel en attente" />}
        </Panel>
        <Panel title="Notes à saisir" action={<Link to="/evaluations">Tout voir</Link>}>
          {evaluations.length ? <ItemList items={evaluations.map((item) => ({
            id: item.id, title: item.title, description: academicDate(item.date) + " · " + item.subject,
            end: <div className="ui-stack"><Badge>{evaluationStatuses[item.status]}</Badge>
              <Link to={"/evaluations/" + item.id + "/notes"} aria-label={"Feuille de notes · " + item.title}>Feuille de notes</Link></div>,
          }))} /> : <EmptyState title="Aucune note à saisir" />}
        </Panel>
      </>}
    />
    <Dialog open={open} onClose={() => setOpen(false)} title="Nouvelle annonce">
      <form className="ui-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <Input label="Titre" required /><Textarea label="Annonce" required />
        {submitted && <Alert>L’annonce est prête. La publication est indisponible dans cet aperçu.</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setOpen(false)}>Fermer</Button>
          <Button type="submit">Vérifier le brouillon</Button></div>
      </form>
    </Dialog>
  </>;
}
