import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { JobsAndIntegrations } from "../../features/operations/JobsAndIntegrations";
import { mockOperations, operationsKey } from "@university/mocks/operations/mockOperations";

export function JobsIntegrationsPage() {
  const operations = useQuery({ queryKey: operationsKey, queryFn: mockOperations.read });
  if (operations.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des jobs et intégrations" /></Card>;
  if (operations.isError) return <Alert tone="danger">Les jobs et intégrations sont indisponibles.
    <Button variant="ghost" onClick={() => { void operations.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <JobsAndIntegrations state={operations.data} />;
}
