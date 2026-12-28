import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Skeleton } from "@university/ui";
import { mockSettings, settingsKey } from "@university/mocks/settings/mockSettings";
import { SystemSettingsForm } from "../../features/settings/SystemSettingsForm";

export function SystemSettingsPage() {
  const settings = useQuery({ queryKey: settingsKey, queryFn: mockSettings.read });
  if (settings.isPending) return <Card className="ui-panel"><Skeleton label="Chargement des paramètres système" /></Card>;
  if (settings.isError) return <Alert tone="danger">Les paramètres système sont indisponibles.
    <Button variant="ghost" onClick={() => { void settings.refetch(); }}>Réessayer</Button>
  </Alert>;
  return <SystemSettingsForm initial={settings.data} />;
}
