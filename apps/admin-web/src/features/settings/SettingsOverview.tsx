import { CalendarDays, Cloud, KeyRound, ShieldCheck } from "lucide-react";
import { Badge, Card } from "@university/ui";

export function SettingsOverview() {
  return <div className="admin-settings-stack">
    <Card tone="ink" className="ui-panel admin-settings-overview">
      <div className="ui-panel-header">
        <Badge variant="warning">Année universitaire de référence</Badge>
        <CalendarDays size={22} aria-hidden="true" />
      </div>
      <h2>Année académique 2026–2027</h2>
      <ul className="admin-settings-items">
        <li><div><strong>Semestre 1</strong><small>7 sept. 2026 – 22 janv. 2027</small></div></li>
        <li><div><strong>Semestre 2</strong><small>1 févr. 2027 – 18 juin 2027</small></div></li>
      </ul>
    </Card>
    <Card tone="coral" className="ui-panel admin-settings-overview">
      <div className="ui-panel-header"><h2>Sécurité et sauvegardes</h2><ShieldCheck size={22} aria-hidden="true" /></div>
      <ul className="admin-settings-items">
        <li><KeyRound size={18} aria-hidden="true" /><div><strong>Authentification SSO</strong><small>Statut de démonstration</small></div><Badge>Configurée</Badge></li>
        <li><Cloud size={18} aria-hidden="true" /><div><strong>Sauvegarde automatique</strong><small>Quotidienne à 03 h 00</small></div><Badge>Simulée</Badge></li>
      </ul>
    </Card>
  </div>;
}
