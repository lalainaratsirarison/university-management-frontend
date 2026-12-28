import { Link } from "react-router-dom";
import { EmptyState, Panel } from "@university/ui";
import { PortalPage } from "../../../shared/PortalPage";

export function RequestsPage() {
  return <PortalPage title="Mes démarches">
    <Panel title="Documents administratifs">
      <EmptyState title="Aucune demande dans l’aperçu" description="Le formulaire est disponible sur le tableau de bord."
        action={<Link to="/">Tableau de bord</Link>} />
    </Panel>
  </PortalPage>;
}
