import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Eye, EyeOff, GraduationCap, ListChecks } from "lucide-react";
import { Alert, Badge, Button, Card, Input } from "@university/ui";

export function PreviewLogin({ space }: { space: string }) {
  const [visible, setVisible] = useState(false);
  const [attempted, setAttempted] = useState(false);
  return <main className="ui-auth">
    <Card tone="ink" className="ui-auth-banner ui-feature">
      <strong className="ui-inline"><GraduationCap aria-hidden="true" /> UniPortail</strong>
      <div className="ui-stack">
        <h1>Portail de gestion universitaire</h1>
        <p>Consultez vos emplois du temps et gérez vos démarches universitaires depuis un même espace.</p>
        <div className="ui-inline"><Badge variant="warning"><ListChecks size={14} aria-hidden="true" />Suivi académique</Badge>
          <Badge variant="coral"><CalendarDays size={14} aria-hidden="true" />Emplois du temps</Badge></div>
      </div>
      <p>INEDIT Université · {space}</p>
    </Card>
    <Card className="ui-auth-card">
      <div className="ui-stack"><h2>Connexion à votre espace</h2><p className="ui-muted">{space} · Aperçu du portail</p></div>
      <form className="ui-form" onSubmit={(event) => { event.preventDefault(); setAttempted(true); }}>
        <Input label="Email universitaire" type="email" autoComplete="username" placeholder="prenom.nom@universite.mg" required />
        <Input label="Mot de passe" type={visible ? "text" : "password"} autoComplete="current-password" required />
        <Button variant="ghost" aria-pressed={visible} onClick={() => setVisible(!visible)}>
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />} Afficher le mot de passe
        </Button>
        {attempted && <Alert>La connexion est indisponible dans cet aperçu. Vous pouvez ouvrir le tableau de bord de démonstration.</Alert>}
        <Button type="submit" variant="secondary">Se connecter <ArrowRight size={18} aria-hidden="true" /></Button>
      </form>
      <Link to="/">Ouvrir le tableau de bord de démonstration</Link>
    </Card>
  </main>;
}
