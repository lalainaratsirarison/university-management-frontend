import { Button, Card, EmptyState } from "@university/ui";

export function MissingRecord({ onSignOut }: { onSignOut: () => void }) {
  return <main className="ui-portal-main"><Card>
    <EmptyState title="Dossier introuvable" action={<Button onClick={onSignOut}>Se déconnecter</Button>} />
  </Card></main>;
}
