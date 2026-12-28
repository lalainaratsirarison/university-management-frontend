import { PortalPage } from "../../../shared/PortalPage";
import { ItemList, Panel } from "@university/ui";
import { announcements } from "../mocks/announcements";

export function AnnouncementsPage() {
  return <PortalPage title="Annonces" homeLabel="Administration">
    <Panel title="Annonces récentes"><ItemList items={announcements} /></Panel>
  </PortalPage>;
}
