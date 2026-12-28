import { Badge, EmptyState, ItemList, Panel } from "@university/ui";
import { studentSessions } from "@university/mocks/portals/studentPortal";
import { PortalPage } from "../../../shared/PortalPage";
import { plural } from "../studentRecords";
import { useStudent } from "../useStudent";

export function CoursesPage() {
  const { id } = useStudent();
  const sessions = studentSessions(id).filter(({ status }) => status !== "cancelled");
  const courses = [...new Set(sessions.map(({ offerId }) => offerId))].map((offerId) => {
    const entries = sessions.filter((entry) => entry.offerId === offerId);
    return { id: offerId, title: entries[0].subject, description: [...new Set(entries.map(({ teacherName }) => teacherName))].join(", "),
      end: <Badge>{plural(entries.length, "séance")}</Badge> };
  });
  return <PortalPage title="Mes cours">
    <Panel title="Enseignements programmés">
      {courses.length ? <ItemList items={courses} /> : <EmptyState title="Aucun cours publié" />}
    </Panel>
  </PortalPage>;
}
