/* Page definie dans le projet — reference visuelle: references/stitch/uniportail_tableau_de_bord_enseignant_ens_01/screen.png */
import { StandardPage, StatCard, HeroCard, Button, EmptyState } from "@university/ui";

export default function TableauDeBordEnseignantEns01Component() {
  return (
    <StandardPage title="UniPortail — Espace Enseignant" domain="teaching" description="Vos seances du jour, vos copies en attente et vos surveillances.">
      <HeroCard
          label="Semestre 2"
          value="Bonjour, Prof. Marc Laurent"
          hint="2 seances et 24 copies en attente"
          icon="school"
        />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Cours aujourd'hui" value="3" icon="calendar_today" />
          <StatCard label="Notes a saisir" value="24 copies" icon="grading" tone="coral" />
          <StatCard label="Assiduite moyenne" value="92,4 %" icon="trending_up" tone="gold" />
      </div>
      <div className="mt-6">
        <EmptyState
          icon={<span className="material-symbols-outlined">cloud_upload</span>}
          title="Pret a etre connecte"
          description="Les donnees proviendront des endpoints backend via le client API."
          action={<Button variant="gold" icon="add">Nouvelle action</Button>}
        />
      </div>
    </StandardPage>
  );
}
