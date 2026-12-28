import { useSearchParams } from "react-router-dom";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { defaultWeek, today } from "@university/mocks/portals/portalWeek";
import { studentSessions } from "@university/mocks/portals/studentPortal";
import { isDay, monday } from "@university/mocks/scheduling/scheduleModels";
import { PortalPage } from "../../../shared/PortalPage";
import { WeekAgenda } from "../../../shared/scheduling/WeekAgenda";
import { useStudent } from "../useStudent";

export function SchedulePage() {
  const { id } = useStudent();
  const [params, setParams] = useSearchParams();
  const sessions = studentSessions(id);
  const requested = params.get("semaine") ?? "";
  const first = isDay(requested) ? monday(requested) : defaultWeek(sessions.map(({ date }) => date), today());
  return <PortalPage title="Emploi du temps">
    <WeekAgenda first={first} entries={sessions} onWeekChange={(semaine) => setParams({ semaine }, { replace: true })}
      actions={({ status, previous, reason }) => <>
        {status === "moved" && previous && <small>
          {"Ancien horaire : " + academicDate(previous.date) + " · " + previous.start + "–" + previous.end + " · " + previous.roomLabel}
        </small>}
        {status !== "scheduled" && reason && <small>{"Motif : " + reason}</small>}
      </>} />
  </PortalPage>;
}
