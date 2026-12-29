import { SectionLinks } from "../../layouts/SectionLinks";

export function ExamNavigation() {
  return <SectionLinks label="Rubriques des examens" links={[["/examens", "Vue d’ensemble"], ["/examens/sessions", "Sessions d’examen"]]} />;
}
