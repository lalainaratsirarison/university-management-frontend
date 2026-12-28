import { Link } from "react-router-dom";
import { useAdmin } from "../../layouts/AdminLayout";
import type { GeneratedKind } from "@university/mocks/documents/templateModels";

export function GenerateDocumentLink({ kind, sourceId }: { kind: GeneratedKind; sourceId: string }) {
  const { canGenerateDocuments } = useAdmin();
  if (!canGenerateDocuments) return null;
  const query = new URLSearchParams({ type: kind, source: sourceId });
  return <Link className="ui-button ui-button--outline" to={"/documents/generation?" + query}>Générer dans le registre</Link>;
}
