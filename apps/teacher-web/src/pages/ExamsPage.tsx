import { ItemList, Panel } from "@university/ui";
import { exams } from "../mocks/exams";
import { PortalPage } from "../../../shared/PortalPage";

export function ExamsPage() {
  return <PortalPage title="Surveillances">
    <Panel title="Examens à surveiller"><ItemList items={exams} /></Panel>
  </PortalPage>;
}
