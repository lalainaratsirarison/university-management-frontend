import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { MaintenanceDashboard } from "../../features/operations/MaintenanceDashboard";
import { mockOperations, operationsKey } from "@university/mocks/operations/mockOperations";

export function MaintenanceBackupsPage() {
  const operations = useQuery({ queryKey: operationsKey, queryFn: mockOperations.read });
  if (operations.isPending) return <Card className="ui-panel"><Skeleton label="Chargement de la maintenance et des sauvegardes" /></Card>;
  if (operations.isError) return <Alert tone="danger">Les données de maintenance sont indisponibles.
    <Button variant="ghost" onClick={() => { void operations.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <MaintenanceDashboard state={operations.data} />;
}
