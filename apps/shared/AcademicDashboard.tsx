import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Card, ItemList, Metric, PageHeader, Panel } from "@university/ui";

export const courses = [
  { id: "architecture", title: "Architecture des systèmes", description: "09h00 – 10h30 · Salle B-204", end: <Badge variant="warning">En cours</Badge> },
  { id: "algo", title: "Algorithmique avancée", description: "11h00 – 12h30 · Labo Info 3", end: <Badge>À venir</Badge> },
  { id: "bdd", title: "Bases de données relationnelles", description: "14h30 – 16h00 · Amphi A", end: <Badge>À venir</Badge> },
];
const announcements = [
  { id: "1", title: "Clôture des inscriptions aux examens", description: "Scolarité" },
  { id: "2", title: "Maintenance Moodle ce week-end", description: "Direction des systèmes d’information" },
  { id: "3", title: "Forum Entreprises Campus", description: "Vie étudiante" },
];

export function AcademicDashboard({ title, description, action, metrics, feature, secondary }: {
  title: string;
  description: string;
  action?: ReactNode;
  metrics: readonly Parameters<typeof Metric>[0][];
  feature: ReactNode;
  secondary: ReactNode;
}) {
  return <div className="ui-dashboard">
    <PageHeader title={title} description={description} context={<Badge>Mardi 18 mars · Semestre de printemps</Badge>} action={action} />
    <section className="ui-metrics" aria-label="Indicateurs">{metrics.map((metric) => <Metric key={metric.label} {...metric} />)}</section>
    <div className="ui-dashboard-columns">
      <div className="ui-stack">
        <Card tone="ink" className="ui-feature">{feature}</Card>
        <Panel title="Cours du jour" action={<Link className="ui-inline" to="/emploi-du-temps">Emploi du temps <ArrowRight size={16} /></Link>}>
          <ItemList items={courses} />
        </Panel>
      </div>
      <div className="ui-stack">
        {secondary}
        <Panel title="Annonces récentes"><ItemList items={announcements} /></Panel>
      </div>
    </div>
  </div>;
}
