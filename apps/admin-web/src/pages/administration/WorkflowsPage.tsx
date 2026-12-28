import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { mockWorkflows, workflowsKey } from "@university/mocks/workflows/mockWorkflows";
import { WorkflowDirectory } from "../../features/workflows/WorkflowDirectory";

export function WorkflowsPage() {
  const workflows = useQuery({ queryKey: workflowsKey, queryFn: mockWorkflows.read });
  if (workflows.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des workflows" /></Card>;
  if (workflows.isError) return <Alert tone="danger">Les workflows sont indisponibles.
    <Button variant="ghost" onClick={() => { void workflows.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <WorkflowDirectory workflows={workflows.data} />;
}
