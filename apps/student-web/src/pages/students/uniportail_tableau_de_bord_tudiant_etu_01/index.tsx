/* Page definie dans le projet — reference visuelle: references/stitch/uniportail_tableau_de_bord_tudiant_etu_01/screen.png */
import { StandardPage, StatCard, HeroCard, Button, EmptyState, ActionCard } from "@university/ui";

export default function TableauDeBordTudiantEtu01Component() {
  return (
    <StandardPage title="ETU-01 · Tableau de bord Étudiant" domain="students" description="Votre parcours academique en un coup d'oeil.">
      <HeroCard
          label="Semestre 2"
          value="Bonjour, Camille"
          hint="L3 Informatique"
          icon="person_outline"
        />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Cours aujourd'hui" value="3" icon="calendar_today" />
          <StatCard label="Moyenne generale" value="14,8 / 20" icon="trending_up" tone="gold" />
          <StatCard label="Assiduite" value="96 %" icon="verified" tone="coral" />
      </div>
      <ActionCard
          badge="Aujourd'hui"
          title="Algorithmique Avancee (CM)"
          description="10h00 - 12h00 — Amphitheatre A"
          icon="arrow_forward"
          action={<Button variant="dark" size="sm">Voir le cours</Button>}
        />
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
