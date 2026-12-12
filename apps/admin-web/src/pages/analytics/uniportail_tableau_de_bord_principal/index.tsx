/* Page definie dans le projet — reference visuelle: references/stitch/uniportail_tableau_de_bord_principal/screen.png */
import { StandardPage, StatCard, HeroCard, Button, ActionCard, ListCard } from "@university/ui";

export default function TableauDeBordPrincipalComponent() {
  return (
    <StandardPage title="UniPortail — Tableau de bord" domain="analytics" description="Pilotez les inscriptions, suivez la performance des facultes et coordonnez la vie universitaire.">
      <HeroCard
          label="Session Automne"
          value="12 400 etudiants"
          hint="Rentree Universitaire 2025"
          icon="school"
        />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Facultes" value="6" icon="account_balance" />
          <StatCard label="Etudiants actifs" value="12 400" icon="school" tone="gold" />
          <StatCard label="Alertes" value="3" icon="notifications" tone="coral" />
      </div>
      <ActionCard
          badge="Inscription"
          title="Gerer les inscriptions"
          description="Ouvrez la campagne et suivez les dossiers en attente de validation."
          icon="arrow_forward"
          action={<Button variant="dark" size="sm">Ouvrir les inscriptions</Button>}
        />
      <div className="mt-6 space-y-3">
          <ListCard title="Camille Laurent" subtitle="L'inscription en ligne est devenue fluide." meta="16 Avr" indicator="4.8" />
          <ListCard title="Pr. Marc Delacroix" subtitle="La saisie des notes et des jurys gagne du temps." meta="02 Avr" indicator="5.0" />
          <ListCard title="Ines Benali" subtitle="L'emploi du temps synchronise les alertes de salle." meta="28 Mar" indicator="5.0" />
      </div>
    </StandardPage>
  );
}
