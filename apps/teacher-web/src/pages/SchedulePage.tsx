import { ItemList, Panel } from "@university/ui";
import { courses } from "../../../shared/AcademicDashboard";
import { PortalPage } from "../../../shared/PortalPage";

export function SchedulePage() {
  return <PortalPage title="Emploi du temps">
    <Panel title="Mardi 18 mars"><ItemList items={courses} /></Panel>
  </PortalPage>;
}
