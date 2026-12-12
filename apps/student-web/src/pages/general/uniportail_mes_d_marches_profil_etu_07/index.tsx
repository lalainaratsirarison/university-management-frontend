/* Page définie dans le projet — référence visuelle: references/stitch/uniportail_mes_d_marches_profil_etu_07/screen.png */
import { StandardPage, StatCard, Button, EmptyState } from "@university/ui";

export default function MesDMarchesProfilEtu07Component() {
  return (
    <StandardPage title="ETU-07 · Mes démarches &amp; Profil" domain="general"
      description="Gerez les informations et les actions de ce module depuis un espace clair et structure.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Elements" value="0" icon="data_object" />
        <StatCard label="En attente" value="0" icon="schedule" tone="gold" />
        <StatCard label="Alertes" value="0" icon="notifications" tone="coral" />
      </div>
      <div className="mt-6">
        <EmptyState
          icon={<span className="material-symbols-outlined">cloud_upload</span>}
          title="Prêt à être connecté"
          description="Les données proviendront des endpoints backend via le client API."
          action={<Button variant="gold" icon="add">Nouvelle action</Button>}
        />
      </div>
    </StandardPage>
  );
}
