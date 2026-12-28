import { ItemList, Panel } from "@university/ui";
import { courses } from "../../../shared/AcademicDashboard";
import { PortalPage } from "../../../shared/PortalPage";

export function AttendancePage() {
  return <PortalPage title="Présences">
    <Panel title="Séances du jour"><ItemList items={courses} /></Panel>
  </PortalPage>;
}
