import { PortalPage } from "../../../shared/PortalPage";
import { ComponentCatalog } from "../components/ComponentCatalog";

export function ComponentCatalogPage() {
  return <PortalPage title="Composants" homeLabel="Administration">
    <ComponentCatalog />
  </PortalPage>;
}
