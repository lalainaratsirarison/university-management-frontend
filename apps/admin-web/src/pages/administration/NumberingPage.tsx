import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { mockNumbering, numberingKey } from "@university/mocks/numbering/mockNumbering";
import { NumberingDirectory } from "../../features/numbering/NumberingDirectory";

export function NumberingPage() {
  const numbering = useQuery({ queryKey: numberingKey, queryFn: mockNumbering.read });
  if (numbering.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des séquences" /></Card>;
  if (numbering.isError) return <Alert tone="danger">Les séquences sont indisponibles.
    <Button variant="ghost" onClick={() => { void numbering.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <NumberingDirectory state={numbering.data} />;
}
