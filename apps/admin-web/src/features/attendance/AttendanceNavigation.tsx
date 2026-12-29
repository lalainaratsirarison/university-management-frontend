import { SectionLinks } from "../../layouts/SectionLinks";

export function AttendanceLinks() {
  return <SectionLinks label="Rubriques des présences" links={[["/presences", "Séances"], ["/presences/justificatifs", "Justificatifs"],
    ["/presences/statistiques", "Statistiques"], ["/presences/alertes", "Alertes et seuils"]]} />;
}
