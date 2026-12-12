/* Page definie dans le projet — reference visuelle: references/stitch/uniportail_mobile_tableau_de_bord_tudiant_etu_01/screen.png */
import { StandardPage, StatCard, HeroCard, ListCard } from "@university/ui";

export default function MobileTableauDeBordTudiantEtu01Component() {
  return (
    <StandardPage title="UniPortail — Tableau de bord Étudiant" domain="students" description="Votre tableau de bord etudiant, optimise pour le mobile.">
      <HeroCard
          label="Semestre 2"
          value="Bonjour, Camille"
          hint="L3 Informatique — N 22401842"
          icon="person_outline"
        />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Moyenne" value="14,8 / 20" icon="trending_up" />
          <StatCard label="Assiduite" value="96 %" icon="verified" tone="gold" />
      </div>
      <div className="mt-6 space-y-3">
          <ListCard title="Algorithmique Avancee (CM)" subtitle="10h00 - 12h00 — Amphitheatre A" meta="Aujourd'hui" indicator="CM" />
          <ListCard title="TP Note Algorithme" subtitle="Publie il y a 2 jours" meta="Note" indicator="17,0/20" />
      </div>
    </StandardPage>
  );
}
