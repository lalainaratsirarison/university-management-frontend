import { ItemList, Panel } from "@university/ui";
import { PortalPage } from "../../../shared/PortalPage";

export function ExamsPage() {
  return <PortalPage title="Examens">
    <Panel title="Prochaine épreuve">
      <ItemList items={[{ id: "bdd", title: "Bases de données relationnelles", description: "Jeudi 20 mars · 09h00 · Amphi B" }]} />
    </Panel>
  </PortalPage>;
}
