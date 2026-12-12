/* Page definie dans le projet — reference visuelle: references/stitch/uniportail_tudiants_inscriptions/screen.png */
import { StandardPage, StatCard, ListCard } from "@university/ui";

export default function TudiantsInscriptionsComponent() {
  return (
    <StandardPage title="UniPortail — Étudiants &amp; Inscriptions" domain="students" description="Consultez les dossiers et suivez les inscriptions de l'annee universitaire.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Etudiants inscrits" value="12 400" icon="school" />
          <StatCard label="En attente" value="148" icon="schedule" tone="gold" />
          <StatCard label="Rejetes" value="12" icon="close" tone="coral" />
      </div>
      <div className="mt-6 space-y-3">
          <ListCard title="Camille Dupont" subtitle="L3 Informatique — Inscription validee" meta="2025-2026" indicator="INSCRIT" />
          <ListCard title="Lucas Moreau" subtitle="M1 Droit — Pieces manquantes" meta="2025-2026" indicator="EN ATTENTE" />
          <ListCard title="Sarah Benali" subtitle="L2 Economie — Inscription validee" meta="2025-2026" indicator="INSCRIT" />
      </div>
    </StandardPage>
  );
}
