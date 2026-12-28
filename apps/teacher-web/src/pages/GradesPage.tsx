import { Panel, Progress } from "@university/ui";
import { PortalPage } from "../../../shared/PortalPage";

export function GradesPage() {
  return <PortalPage title="Saisie des notes">
    <Panel title="Partiel d’algorithmique avancée"><Progress label="44 copies notées sur 68" value={44} max={68} /></Panel>
  </PortalPage>;
}
