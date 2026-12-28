import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { mockRetention, retentionKey } from "@university/mocks/retention/mockRetention";
import { RetentionDirectory } from "../../features/retention/RetentionDirectory";

export function RetentionPoliciesPage() {
  const retention = useQuery({ queryKey: retentionKey, queryFn: mockRetention.read });
  if (retention.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des politiques de rétention" /></Card>;
  if (retention.isError) return <Alert tone="danger">Les politiques de rétention sont indisponibles.
    <Button variant="ghost" onClick={() => { void retention.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <RetentionDirectory rules={retention.data} />;
}
