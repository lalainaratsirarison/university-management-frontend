import { ItemList, Panel } from "@university/ui";
import { courses } from "../../../shared/AcademicDashboard";
import { PortalPage } from "../../../shared/PortalPage";

export function CoursesPage() {
  return <PortalPage title="Mes cours">
    <Panel title="Enseignements du semestre"><ItemList items={courses} /></Panel>
  </PortalPage>;
}
