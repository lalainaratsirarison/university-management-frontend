import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, Dialog, EmptyState, PageHeader, Panel } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { mockOffers } from "@university/mocks/teaching/mockOffers";
import { OfferActivities } from "../../features/teaching/OfferActivities";
import { OfferDetailsEditor } from "../../features/teaching/OfferDetailsEditor";
import { offerActions, offerStatuses, offerTransitions, scopeKey, totalHours, type OfferStatus } from "@university/mocks/teaching/offerModels";
import { OfferStaffing } from "../../features/teaching/OfferStaffing";
import { formatHours } from "@university/mocks/teachers/teacherModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function OfferDetailPage() {
  const { id } = useParams();
  return <OfferDetail key={id} id={id} />;
}

function OfferDetail({ id }: { id: string | undefined }) {
  const { profile, canEditOffers, canOpenOffers, canReadCurricula, canReadTeachers, canReadStudents, canReadSchedule, canReadEvaluations } = useAdmin();
  const { state } = useLocation();
  const [offer, setOffer] = useState(() => mockOffers.list().find((item) => item.id === id));
  const [message, setMessage] = useState(typeof state?.message === "string" ? state.message : "");
  const [error, setError] = useState("");
  const [destination, setDestination] = useState<OfferStatus>();
  const [editing, setEditing] = useState(false);
  if (!offer) return <EmptyState title="Enseignement introuvable" action={<Link to="/enseignements">Voir les enseignements</Link>} />;
  const editable = canEditOffers && offer.status === "planned";
  const transitions: readonly OfferStatus[] = canOpenOffers ? offerTransitions[offer.status] : [];
  const time = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Enseignements", to: "/enseignements" }, { label: offer.id }]} />
    <PageHeader title={offer.subjectLabel} description={[offer.programLabel, offer.levelLabel, offer.yearId, offer.periodLabel].join(" · ")}
      context={<Badge variant={offer.status === "open" || offer.status === "running" ? "success" : "default"}>{offerStatuses[offer.status]}</Badge>}
      action={transitions.length > 0 && <div className="ui-inline">{transitions.map((status) => <Button key={status}
        variant={status === "cancelled" ? "outline" : "primary"} onClick={() => { setError(""); setDestination(status); }}>{offerActions[status]}</Button>)}</div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <div className="admin-structure-grid">
      <Panel title="Programme et volumes">
        <dl className="admin-record-values">
          <div><dt>Version du programme</dt><dd>{canReadCurricula ? <Link to={"/programmes/" + offer.curriculum.id}>Programme V{offer.curriculum.version}</Link>
            : "V" + offer.curriculum.version}</dd></div>
          <div><dt>Période</dt><dd>{academicDate(offer.start)} au {academicDate(offer.end)}</dd></div>
          <div><dt>Volume prévu</dt><dd>{formatHours(offer.hours)}</dd></div>
          <div><dt>Heures d’activité</dt><dd>{formatHours(totalHours(offer.activities))}</dd></div>
          <div><dt>Heures attribuées</dt><dd>{formatHours(totalHours(offer.team))}</dd></div>
        </dl>
        {offer.description && <p>{offer.description}</p>}
        {canReadSchedule && <Link to={"/emploi-du-temps?annee=" + encodeURIComponent(offer.yearId) + "&enseignement=" + offer.id}>Voir l’emploi du temps</Link>}
        {canReadEvaluations && <Link to={"/evaluations?enseignement=" + offer.id}>Voir les évaluations</Link>}
      </Panel>
      <Panel title="Cibles pédagogiques" action={editable && <Button variant="outline" size="sm" onClick={() => setEditing(true)}>Modifier les cibles</Button>}>
        <ul className="admin-structure-list">{offer.targets.map((target) => <li key={scopeKey(target)}>
          {canReadStudents ? <Link to={"/classes/" + target.cohortId + (target.waveId ? "/vagues/" + target.waveId + "/groupes" : "")}>{target.label}</Link> : target.label}
        </li>)}</ul>
      </Panel>
    </div>
    <div className="admin-structure-grid">
      <OfferStaffing offer={offer} actorId={profile.id} editable={editable} canReadTeachers={canReadTeachers} onChange={(entry) => { setOffer(entry); setMessage("Équipe mise à jour."); }} />
      <OfferActivities offer={offer} actorId={profile.id} editable={editable} onChange={(entry) => { setOffer(entry); setMessage("Activités mises à jour."); }} />
    </div>
    <Panel title="Historique de l’enseignement">
      <ol className="admin-structure-list">{offer.history.map(({ status, at }, index) =>
        <li key={at + status + index}><strong>{offerStatuses[status]}</strong><time dateTime={at}>{time.format(new Date(at))}</time></li>)}</ol>
    </Panel>
    {editing && <OfferDetailsEditor offer={offer} actorId={profile.id} onClose={() => setEditing(false)} onSave={(entry) => {
      setOffer(entry);
      setEditing(false);
      setMessage("Cibles mises à jour.");
    }} />}
    {destination && <Dialog open title={offerActions[destination] + " ?"} onClose={() => setDestination(undefined)}>
      <p>{destination === "open" ? "Vérifiez l’équipe, les activités et la répartition des heures avant d’ouvrir l’enseignement." :
        "Le nouveau statut sera conservé dans l’historique."}</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setDestination(undefined)}>Revenir à la fiche</Button>
        <Button variant={destination === "cancelled" ? "danger" : "primary"} onClick={() => {
          try {
            setOffer(mockOffers.transition(offer.id, offer.status, destination, profile.id));
            setDestination(undefined);
            setMessage("Statut de l’enseignement mis à jour.");
          } catch (failure) { setError((failure as Error).message); }
        }}>Confirmer</Button></div>
    </Dialog>}
  </div>;
}
