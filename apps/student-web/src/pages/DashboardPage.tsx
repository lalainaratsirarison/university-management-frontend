import { Link } from "react-router-dom";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { scoreLabel } from "@university/mocks/evaluations/evaluationModels";
import { studentAttendance, studentSessions } from "@university/mocks/portals/studentPortal";
import type { Occurrence } from "@university/mocks/scheduling/scheduleModels";
import { attendanceRate } from "@university/mocks/students/models";
import { Badge, Card, PageHeader } from "@university/ui";
import { DayAgenda, type HomeSession } from "../../../shared/home/DayAgenda";
import { HomeRows, HomeSection } from "../../../shared/home/HomeSection";
import { NextSession, upcoming } from "../../../shared/home/NextSession";
import { capitalized, dayLabel, useNow } from "../../../shared/home/useNow";
import { PublishedGrades } from "../PublishedGrades";
import { canJustify, studentYear } from "../studentRecords";
import { useStudent } from "../useStudent";

const homeSession = ({ id, subject, date, start, end, status, roomLabel, teacherName }: Occurrence): HomeSession =>
  ({ id, title: subject, detail: [roomLabel, teacherName].filter(Boolean).join(", "), date, start, end, cancelled: status === "cancelled", moved: status === "moved" });

export function DashboardPage() {
  const student = useStudent();
  const { day, clock } = useNow();
  const sessions = studentSessions(student.id).map(homeSession);
  const daily = sessions.filter(({ date }) => date === day);
  const { stats, thresholds, entries } = studentAttendance(student.id, studentYear(student));
  const rate = stats && attendanceRate(stats);
  const absences = entries.filter(canJustify);
  return <div className="home">
    <PageHeader title={"Bonjour " + student.name.split(" ")[0]} description={capitalized(dayLabel(day))} />
    <NextSession session={upcoming(sessions, day, clock)} day={day} clock={clock} hadSession={daily.some(({ cancelled }) => !cancelled)} />
    <div className="home-columns">
      <div>
        <HomeSection title="À faire">
          {absences.length ? <HomeRows rows={absences.map(({ occurrence }) => ({ id: occurrence.id, title: "Justifier une absence",
            detail: occurrence.subject + ", " + academicDate(occurrence.date),
            end: <Link to={"/assiduite/justificatifs?absence=" + encodeURIComponent(occurrence.id)} className="ui-button ui-button--primary ui-button--sm"
              aria-label={"Justifier : " + occurrence.subject}>Justifier</Link> }))} />
            : <p className="ui-muted">Rien en attente.</p>}
        </HomeSection>
        {daily.length > 0 && <HomeSection title="Aujourd’hui" action={<Link to={"/emploi-du-temps?semaine=" + day}>Ma semaine</Link>}>
          <Card><DayAgenda clock={clock} sessions={daily} /></Card>
        </HomeSection>}
      </div>
      <div>
        <HomeSection title="Dernières notes" action={<Link to="/notes">Toutes les notes</Link>}>
          <PublishedGrades empty={<p className="ui-muted">Aucune note publiée</p>}>{(grades) => <HomeRows rows={grades.slice(0, 3).map(({ evaluation, grade }) => ({
            id: evaluation.id, title: evaluation.title, detail: evaluation.subject,
            end: <span className="home-value">{scoreLabel(grade, evaluation.maxScore)}</span>,
          }))} />}</PublishedGrades>
        </HomeSection>
        {rate !== null && <HomeSection title="Assiduité" action={<Link to="/assiduite">Détail</Link>}>
          <HomeRows rows={[{ id: "rate", title: "Séances suivies", detail: "Seuil de l’établissement : " + thresholds.minimumRate + " %",
            end: <>{rate < thresholds.minimumRate && <Badge variant="coral">Sous le seuil</Badge>}<span className="home-value">{rate + " %"}</span></> }]} />
        </HomeSection>}
      </div>
    </div>
  </div>;
}
