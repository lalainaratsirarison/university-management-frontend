import { useState } from "react";
import { Clock3, Eye, ListChecks, Plus, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Badge, Button, Dialog, Input, ItemList, Panel, Progress, Textarea } from "@university/ui";
import { AcademicDashboard, courses } from "../../../shared/AcademicDashboard";

import { teacherName } from "@university/mocks/teachers/teacherModels";
import { exams } from "../mocks/exams";
import { useTeacher } from "../useTeacher";

export function DashboardPage() {
  const teacher = useTeacher();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return <>
    <AcademicDashboard title={"Bonjour, " + teacherName(teacher)} description="Vous avez 3 séances aujourd’hui et 24 copies en attente de notation."
      action={<Button variant="secondary" onClick={() => { setSubmitted(false); setOpen(true); }}><Plus size={18} aria-hidden="true" />Nouvelle annonce</Button>}
      context="Mardi 18 mars · Semestre de printemps" sessions={courses}
      metrics={[
        { label: "Cours aujourd’hui", value: "3 séances", note: "4h30 au total", icon: Clock3 },
        { label: "Notes à saisir", value: "24 copies", note: "Échéance · 21 mars", tone: "coral", icon: ListChecks },
        { label: "Prochaine surveillance", value: "Jeu. 20 mars", note: "Amphi B · 09h00", tone: "warning", icon: Eye },
        { label: "Taux de présence moyen", value: "92,4 %", note: "+1,8 % ce mois", icon: TrendingUp },
      ]}
      feature={<><Badge variant="coral">Action prioritaire</Badge><h2>Saisie des notes · Partiel d’algorithmique avancée</h2>
        <p>Il reste 24 copies à évaluer pour le groupe L3 Informatique avant la clôture du jury.</p>
        <Progress label="44 copies notées sur 68" value={44} max={68} />
        <Link to="/notes" className="ui-button ui-button--primary"><ListChecks size={18} aria-hidden="true" />Voir la saisie des notes</Link></>}
      secondary={<Panel title="Surveillances d’examens" action={<Link to="/examens">Tout voir</Link>}><ItemList items={exams} /></Panel>}
    />
    <Dialog open={open} onClose={() => setOpen(false)} title="Nouvelle annonce">
      <form className="ui-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <Input label="Titre" required /><Textarea label="Annonce" required />
        {submitted && <Alert>L’annonce est prête. La publication est indisponible dans cet aperçu.</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setOpen(false)}>Fermer</Button>
          <Button type="submit">Vérifier le brouillon</Button></div>
      </form>
    </Dialog>
  </>;
}
