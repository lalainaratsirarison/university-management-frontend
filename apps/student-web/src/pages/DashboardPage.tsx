import { useState } from "react";
import { BookOpen, CalendarDays, Clock3, FileText, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { Alert, Badge, Button, Dialog, ItemList, Panel, Select, Textarea } from "@university/ui";
import { AcademicDashboard, courses } from "../../../shared/AcademicDashboard";

import { scoreLabel } from "@university/mocks/evaluations/evaluationModels";
import { PublishedGrades } from "../PublishedGrades";
import { useStudent } from "../useStudent";

export function DashboardPage() {
  const student = useStudent();
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return <>
    <AcademicDashboard title={"Bonjour, " + student.name} description="Vous avez 3 cours prévus aujourd’hui."
      action={<Button variant="secondary" onClick={() => { setSubmitted(false); setOpen(true); }}><FileText size={18} aria-hidden="true" />Demander un document</Button>}
      context="Mardi 18 mars · Semestre de printemps" sessions={courses}
      metrics={[
        { label: "Cours aujourd’hui", value: "3 séances", note: "4h30 au total", icon: Clock3 },
        { label: "Prochain examen", value: "Jeu. 20 mars", note: "Amphi B · 09h00", tone: "coral", icon: CalendarDays },
        { label: "Taux d’assiduité", value: "96 %", note: "Aucune alerte", icon: ListChecks },
      ]}
      feature={<><Badge variant="warning">Prochain cours · 09h00 – 10h30</Badge><h2>Architecture des systèmes</h2>
        <p>M1 / L3 Info · Salle B-204 · Prof. Marc Laurent</p>
        <Link to="/cours" className="ui-button ui-button--primary"><BookOpen size={18} aria-hidden="true" />Voir les cours</Link></>}
      secondary={<Panel title="Dernières notes publiées" action={<Link to="/notes">Tout voir</Link>}>
        <PublishedGrades>{(grades) => <ItemList items={grades.slice(0, 3).map(({ evaluation, grade }) => ({
          id: evaluation.id, title: evaluation.title, description: evaluation.subject, end: <Badge>{scoreLabel(grade, evaluation.maxScore)}</Badge>,
        }))} />}</PublishedGrades>
      </Panel>}
    />
    <Dialog open={open} onClose={() => setOpen(false)} title="Demander un document administratif">
      <form className="ui-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <Select label="Type de document" defaultValue="" required><option value="" disabled>Choisir un document</option>
          <option>Certificat de scolarité</option><option>Relevé de notes</option></Select>
        <Textarea label="Précisions" placeholder="Facultatif" />
        {submitted && <Alert>Le formulaire est valide. L’envoi est indisponible dans cet aperçu.</Alert>}
        <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setOpen(false)}>Fermer</Button>
          <Button type="submit">Vérifier la demande</Button></div>
      </form>
    </Dialog>
  </>;
}
