import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { featureFlagsKey, mockFeatureFlags } from "@university/mocks/feature-flags/mockFeatureFlags";
import { FeatureFlagDirectory } from "../../features/feature-flags/FeatureFlagDirectory";

export function FeatureFlagsPage() {
  const flags = useQuery({ queryKey: featureFlagsKey, queryFn: mockFeatureFlags.list });
  if (flags.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des feature flags" /></Card>;
  if (flags.isError) return <Alert tone="danger">Les feature flags sont indisponibles.
    <Button variant="ghost" onClick={() => { void flags.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <FeatureFlagDirectory flags={flags.data} />;
}
