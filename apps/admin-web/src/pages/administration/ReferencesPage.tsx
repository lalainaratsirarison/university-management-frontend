import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { mockReferences, referencesKey } from "@university/mocks/references/mockReferences";
import { ReferenceDirectory } from "../../features/references/ReferenceDirectory";

export function ReferencesPage() {
  const references = useQuery({ queryKey: referencesKey, queryFn: mockReferences.list });
  if (references.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des référentiels" /></Card>;
  if (references.isError) return <Alert tone="danger">Les référentiels sont indisponibles.
    <Button variant="ghost" onClick={() => { void references.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <ReferenceDirectory entries={references.data} />;
}
