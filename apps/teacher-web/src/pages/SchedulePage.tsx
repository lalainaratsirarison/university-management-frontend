import { Link, useSearchParams } from "react-router-dom";
import { defaultWeek, today } from "@university/mocks/portals/portalWeek";
import { teacherSessions } from "@university/mocks/portals/teacherPortal";
import { isDay, monday } from "@university/mocks/scheduling/scheduleModels";
import { PortalPage } from "../../../shared/PortalPage";
import { WeekAgenda } from "../../../shared/scheduling/WeekAgenda";
import { useTeacher } from "../useTeacher";

export function SchedulePage() {
  const teacher = useTeacher();
  const [params, setParams] = useSearchParams();
  const entries = teacherSessions(teacher.id).map(({ occurrence }) => occurrence);
  const requested = params.get("semaine") ?? "";
  const first = isDay(requested) ? monday(requested) : defaultWeek(entries.map(({ date }) => date), today());
  return <PortalPage title="Emploi du temps">
    <WeekAgenda first={first} entries={entries} onWeekChange={(week) => setParams({ semaine: week }, { replace: true })}
      actions={(entry) => entry.status !== "cancelled" && <Link to={"/presences/seances/" + entry.id}>Feuille d’appel</Link>} />
  </PortalPage>;
}
