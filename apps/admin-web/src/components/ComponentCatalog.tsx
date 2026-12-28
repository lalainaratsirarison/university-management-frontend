import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Accordion, ActionMenu, Alert, Avatar, AvatarGroup, BarChart, ChoiceGroup, FileInput, RangeInput, Tooltip, Badge, Button, Card, Dialog, EmptyState, Input, Panel, Progress, SearchInput, Select, Skeleton, Spinner, Tabs, Textarea, Toast, Toggle } from "@university/ui";

export function ComponentCatalog() {
  const [confirming, setConfirming] = useState(false);
  const [notified, setNotified] = useState(false);
  return <><Tabs label="Familles de composants" tabs={[
    { id: "actions", label: "Actions et statuts", content: <div className="ui-stack">
      <Panel title="Boutons">
        <div className="ui-inline"><Button onClick={() => setConfirming(true)}>Confirmer <ArrowRight size={16} aria-hidden="true" /></Button>
          <Button variant="secondary">Secondaire</Button><Button variant="outline">Contour</Button>
          <Button variant="ghost">Discret</Button><Button variant="danger">Destructif</Button>
          <Button disabled>Désactivé</Button><Button isLoading>Chargement</Button>
          <Tooltip text="Les actions s’appliquent à la ligne sélectionnée.">Actions rapides</Tooltip>
          <ActionMenu label="Actions rapides"><Button variant="ghost" onClick={() => setConfirming(true)}>Publier</Button></ActionMenu></div>
      </Panel>
      <Panel title="Statuts et avatars"><div className="ui-inline"><Avatar name="Claire Martin" /><Badge>Archivé</Badge>
        <Badge variant="success">Actif</Badge><Badge variant="warning">En attente</Badge>
        <Badge variant="danger">Suspendu</Badge><Badge variant="coral">Prioritaire</Badge><Badge variant="info">Information</Badge>
        <AvatarGroup people={[{ name: "Claire Martin" }, { name: "Antoine Lefèvre" }, { name: "Sarah Benali" }]} />
      </div></Panel>
    </div> },
    { id: "forms", label: "Formulaires", content: <Panel title="Champs et filtres">
      <SearchInput label="Recherche" placeholder="Rechercher un étudiant…" />
      <Input label="Email universitaire" type="email" helperText="Utilisez votre adresse universitaire." />
      <Input label="Matricule" error="Le matricule est obligatoire." />
      <Select label="Statut"><option>Tous les statuts</option><option>Actif</option><option>Suspendu</option></Select>
      <Textarea label="Commentaire" placeholder="Écrire un commentaire…" /><Toggle defaultChecked>Activer les notifications</Toggle>
      <ChoiceGroup legend="Canaux de notification" multiple name="channels" options={[{ value: "email", label: "Email" }, { value: "portal", label: "Portail" }]} />
      <RangeInput label="Seuil d’assiduité" min={0} max={100} defaultValue={80} />
      <FileInput label="Importer un fichier" accept=".csv,.pdf" helperText="Formats CSV ou PDF" />
    </Panel> },
    { id: "feedback", label: "Retours et chargement", content: <div className="ui-stack">
      <Panel title="Alertes et progression"><Alert>Les résultats sont en cours de validation.</Alert>
        <Alert tone="danger">La synchronisation a échoué.</Alert><Progress label="Importation des dossiers · 75 %" value={75} />
        <Skeleton label="Chargement des dossiers" /><Spinner /></Panel>
      <Panel title="Indicateurs"><BarChart title="Présence par faculté" max={100} unit=" %" values={[{ label: "Sciences", value: 94 }, { label: "Droit", value: 87 }]} /></Panel>
      <Panel title="Sections repliables"><Accordion items={[{ id: "1", title: "Quand les notes sont-elles visibles ?", content: "Après validation et publication des résultats." }]} /></Panel>
      <Panel title="État vide"><EmptyState icon={Mail} title="Aucun message" description="Les prochains messages apparaîtront ici." /></Panel>
      <Card tone="ink" className="ui-feature"><h2>Carte mise en avant</h2><p>Une action prioritaire ou un cours à venir.</p></Card>
    </div> },
  ]} />
    <Dialog open={confirming} onClose={() => setConfirming(false)} title="Confirmer la publication ?">
      <div className="ui-stack">
        <p>Cette action illustre une confirmation de publication.</p>
        <div className="ui-dialog-actions">
          <Button variant="outline" onClick={() => setConfirming(false)}>Annuler</Button>
          <Button onClick={() => { setConfirming(false); setNotified(true); }}>Confirmer</Button>
        </div>
      </div>
    </Dialog>
    {notified && <Toast tone="success" onDismiss={() => setNotified(false)}>Confirmation reçue.</Toast>}
  </>;
}
