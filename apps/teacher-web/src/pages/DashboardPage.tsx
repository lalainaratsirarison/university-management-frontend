import { Check, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { teacherClasses, teacherEvaluations } from "@university/mocks/portals/teacherPortal";
import { Badge, Card, PageHeader } from "@university/ui";
import { DayAgenda, type HomeSession } from "../../../shared/home/DayAgenda";
import { HomeRows, HomeSection } from "../../../shared/home/HomeSection";
import { NextSession, upcoming } from "../../../shared/home/NextSession";
import { capitalized, dayLabel, useNow } from "../../../shared/home/useNow";
import { isLive, teacherCalls, type TeacherCall } from "../teacherCalls";
import { useTeacher } from "../useTeacher";

const sheetPath = (id: string) => "/presences/seances/" + id;
const isDone = ({ status }: TeacherCall) => status === "closed" || status === "validated";
const callAction = ({ status }: TeacherCall) => status === "planned" ? "Faire l’appel" : "Continuer l’appel";

function homeSession(call: TeacherCall): HomeSession {
  const { occurrence, maintained } = call;
  return {
    id: occurrence.id, title: occurrence.subject, date: occurrence.date, start: occurrence.start, end: occurrence.end, cancelled: !maintained, moved: occurrence.status === "moved",
    detail: [occurrence.roomLabel, ...occurrence.targets.map(({ label }) => label)].filter(Boolean).join(", "),
    action: maintained && isDone(call) && <Badge variant="success"><Check size={14} aria-hidden="true" />Appel clôturé</Badge>,
  };
}

export function DashboardPage() {
  const teacher = useTeacher();
  const { day, clock } = useNow();
  const calls = teacherCalls(teacher.id);
  const daily = calls.filter(({ occurrence }) => occurrence.date === day);
  const maintained = daily.filter((call) => call.maintained).length;
  const next = upcoming(calls.map(homeSession), day, clock);
  const nextCall = calls.find(({ occurrence }) => occurrence.id === next?.id);
  // La séance affichée en tête porte déjà son bouton tant que son appel n’est pas commencé.
  const unfinished = calls.filter((call) => isLive(call)
    || (call.status === "planned" && (call.occurrence.date < day || (call.occurrence.date === day && call.occurrence.end <= clock))));
  // Un brouillon n’attend des notes qu’une fois l’évaluation passée.
  const evaluations = teacherEvaluations(teacher.id)
    .filter(({ status, date }) => status === "entry" || (status === "draft" && date <= day));
  const classes = teacherClasses(teacher.id);
  const pending = [
    ...unfinished.map((call) => ({ id: call.occurrence.id, title: callAction(call), to: sheetPath(call.occurrence.id), action: "Ouvrir", name: call.occurrence.subject,
      detail: [call.occurrence.subject, academicDate(call.occurrence.date), call.occurrence.start].join(", ") })),
    ...evaluations.map((item) => ({ id: item.id, title: "Saisir les notes", to: "/evaluations/" + item.id + "/notes", name: item.title,
      action: item.status === "draft" ? "Ouvrir" : "Continuer",
      detail: item.title + ", " + item.rows.filter(({ status }) => status !== "pending").length + " sur " + item.rows.length + " saisies" })),
  ];
  return <div className="home">
    <PageHeader title={capitalized(dayLabel(day))}
      description={maintained ? maintained + (maintained > 1 ? " séances" : " séance") + " aujourd’hui" : undefined} />
    <NextSession session={next} day={day} clock={clock} hadSession={maintained > 0} action={nextCall && !isDone(nextCall) &&
      <Link to={sheetPath(nextCall.occurrence.id)} className="ui-button ui-button--primary"><ClipboardCheck size={18} aria-hidden="true" />{callAction(nextCall)}</Link>} />
    <div className="home-columns">
      <div>
        {daily.length > 0 && <HomeSection title="Ma journée" action={<Link to={"/emploi-du-temps?semaine=" + day}>Voir la semaine</Link>}>
          <Card><DayAgenda clock={clock} sessions={daily.map(homeSession)} /></Card>
        </HomeSection>}
        <HomeSection title="À terminer">
          {pending.length ? <HomeRows rows={pending.map(({ id, title, detail, to, action, name }) => ({ id, title, detail,
            end: <Link to={to} className="ui-button ui-button--outline ui-button--sm" aria-label={title + " : " + name}>{action}</Link> }))} />
            : <p className="ui-muted">Rien à terminer.</p>}
        </HomeSection>
      </div>
      <div>
        {classes.length > 0 && <HomeSection title="Mes classes" action={<Link to="/cours">Enseignements</Link>}>
          <HomeRows rows={classes.map(({ id, label, subject, students }) => ({ id, title: label, detail: subject,
            end: <span>{students} {students > 1 ? "étudiants" : "étudiant"}</span> }))} />
        </HomeSection>}
      </div>
    </div>
  </div>;
}
