import { ItemList, Panel } from "@university/ui";
import { courses } from "../../../shared/AcademicDashboard";
import { PortalPage } from "../../../shared/PortalPage";

export function TeachingPage() {
  return <PortalPage title="Enseignements">
    <Panel title="Mes enseignements"><ItemList items={courses} /></Panel>
  </PortalPage>;
}
