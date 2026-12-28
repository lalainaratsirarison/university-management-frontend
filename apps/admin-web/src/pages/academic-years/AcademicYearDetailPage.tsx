import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, Dialog, EmptyState, PageHeader, Panel } from "@university/ui";
import { academicDate, mockAcademicYears, transitions, yearStatuses } from "@university/mocks/academic-years/mockAcademicYears";
import { useAdmin } from "../../layouts/AdminLayout";

export function AcademicYearDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const { profile, canEditAcademicYears } = useAdmin();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(state?.message as string | undefined);
  const year = mockAcademicYears.list().find((entry) => entry.id === id);
  if (!year) return <EmptyState title="Année universitaire introuvable"
    action={<Link to="/annees-universitaires">Revenir aux années</Link>} />;
  const transition = transitions[year.status];
  const editable = canEditAcademicYears && (year.status === "active" || year.status === "planned");
  const effect = { active: "Cette année devient l’année de référence pour les nouvelles inscriptions.",
    closed: "Les inscriptions et le calendrier de cette année passent en consultation.",
    archived: "Cette année et ses données restent accessibles dans l’historique." };

  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Années universitaires", to: "/annees-universitaires" }, { label: year.id }]} />
    <PageHeader title={"Année universitaire " + year.id} description={academicDate(year.start) + " au " + academicDate(year.end)}
      action={<Link className="ui-button ui-button--primary" to="calendrier">Calendrier académique</Link>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Informations de l’année">
      <div className="ui-inline"><Badge variant={year.status === "active" ? "success" : "default"}>{yearStatuses[year.status]}</Badge>
        <span>{year.entries.length} période(s) et événement(s)</span></div>
      {year.description && <p>{year.description}</p>}
      {(editable || (canEditAcademicYears && transition)) && <div className="ui-inline">
        {editable && <Link className="ui-button ui-button--outline" to="modifier">Modifier l’année</Link>}
        {canEditAcademicYears && transition && <Button variant="outline" onClick={() => { setError(""); setConfirm(true); }}>{transition.label}</Button>}
      </div>}
    </Panel>
    {transition && <Dialog title={transition.label} open={confirm} onClose={() => setConfirm(false)}>
      <p>{effect[transition.next]}</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions">
        <Button variant="outline" onClick={() => setConfirm(false)}>Annuler</Button>
        <Button variant="primary" onClick={() => {
          try {
            mockAcademicYears.transition(year.id, year.status, profile.id);
            setMessage("Statut mis à jour · " + yearStatuses[transition.next]);
            setConfirm(false);
          } catch (failure) { setError((failure as Error).message); }
        }}>Confirmer</Button>
      </div>
    </Dialog>}
  </div>;
}
