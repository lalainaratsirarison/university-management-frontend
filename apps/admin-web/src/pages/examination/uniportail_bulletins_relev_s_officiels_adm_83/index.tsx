/* Page définie dans le projet — référence visuelle: references/stitch/uniportail_bulletins_relev_s_officiels_adm_83/screen.png */
import { StandardPage, StatCard, Button, EmptyState } from "@university/ui";

export default function BulletinsRelevSOfficielsAdm83Component() {
  return (
    <StandardPage title="UniPortail — Bulletins &amp; relevés officiels (ADM-83)" domain="examination"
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
