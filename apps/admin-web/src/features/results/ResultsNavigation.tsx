import { SectionLinks } from "../../layouts/SectionLinks";

export function ResultsNavigation() {
  return <SectionLinks label="Rubriques des résultats" links={[["/resultats", "Résultats semestriels"], ["/jurys", "Jurys"], ["/bulletins", "Bulletins et relevés"]]} />;
}
