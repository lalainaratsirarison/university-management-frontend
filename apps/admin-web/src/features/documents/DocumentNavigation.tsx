import { SectionLinks } from "../../layouts/SectionLinks";
import { useAdmin } from "../../layouts/AdminLayout";

export function DocumentNavigation() {
  const { canDepositDocuments, canGenerateDocuments } = useAdmin();
  const links: [string, string][] = [
    ["/documents", "Registre"], ["/documents/validations", "À vérifier"], ["/documents/types", "Types de documents"],
    ["/documents/modeles", "Modèles"],
  ];
  if (canDepositDocuments) links.push(["/documents/depot", "Déposer"]);
  if (canGenerateDocuments) links.push(["/documents/generation", "Générer"]);
  return <SectionLinks label="Rubriques des documents" links={links} />;
}
