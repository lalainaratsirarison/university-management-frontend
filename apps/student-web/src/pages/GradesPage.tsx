import { ItemList, Panel } from "@university/ui";
import { grades } from "../mocks/grades";
import { PortalPage } from "../../../shared/PortalPage";

export function GradesPage() {
  return <PortalPage title="Notes et résultats">
    <Panel title="Notes publiées"><ItemList items={grades} /></Panel>
  </PortalPage>;
}
