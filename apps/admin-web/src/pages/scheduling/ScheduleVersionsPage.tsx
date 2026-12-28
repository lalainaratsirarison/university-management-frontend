import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, Dialog, EmptyState, PageHeader, Panel } from "@university/ui";
import { enrollmentYears } from "@university/mocks/academic-years/mockAcademicYears";
import { mockSchedule, schedulePlan } from "@university/mocks/scheduling/mockSchedule";
import { planStatuses, type PlanStatus } from "@university/mocks/scheduling/scheduleModels";
import { ScheduleLinks, ScheduleYearSelect, useScheduleYear } from "../../features/scheduling/ScheduleNavigation";
import { useAdmin } from "../../layouts/AdminLayout";

const transitionLabels = {
  draft: "Ouvrir un brouillon", review: "Soumettre à vérification", approved: "Valider le planning", published: "Publier le planning",
};
const forward = { draft: "review", review: "approved", approved: "published", published: "draft" } as const;

export function ScheduleVersionsPage() {
  const scope = useScheduleYear();
  return <ScheduleVersions key={scope.year.id} scope={scope} />;
}

function ScheduleVersions({ scope }: { scope: ReturnType<typeof useScheduleYear> }) {
  const { year } = scope;
  const { profile, canEditSchedule, canPublishSchedule } = useAdmin();
  const [data, setData] = useState(mockSchedule.list);
  const [destination, setDestination] = useState<PlanStatus>();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const plan = schedulePlan(data, year.id);
  const next = forward[plan.status];
  const openYear = enrollmentYears().includes(year.id);
  const canAdvance = openYear && (next === "draft" || next === "review" ? canEditSchedule : canPublishSchedule);
  const formatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });
  const query = "?annee=" + encodeURIComponent(year.id);
  function confirm(status: PlanStatus) { setError(""); setDestination(status); }
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Emploi du temps", to: "/emploi-du-temps" + query }, { label: "Versions" }]} />
    <PageHeader title="Versions et publication" description="Vérifiez et publiez le brouillon. Chaque publication conserve un instantané des séances." />
    <ScheduleLinks yearId={year.id} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="État du planning" action={<Badge variant={plan.status === "published" ? "success" : "default"}>{planStatuses[plan.status]}</Badge>}>
      <ScheduleYearSelect {...scope} />
      <div className="ui-inline"><span>{plan.occurrences.length} séance(s) dans la version de travail</span>
        {canAdvance && <Button onClick={() => confirm(next)}>{transitionLabels[next]}</Button>}
        {openYear && canEditSchedule && (plan.status === "review" || plan.status === "approved") &&
          <Button variant="outline" onClick={() => confirm("draft")}>Revenir au brouillon</Button>}
        <Link to={"/emploi-du-temps/occurrences" + query}>Voir les modifications de séances</Link>
      </div>
    </Panel>
    <Panel title="Historique des versions">
      {plan.versions.length ? <ul className="admin-structure-list">{plan.versions.map((version, index) =>
        <li key={version.number}><div className="ui-item-copy"><strong>Version {version.number}</strong>
          <small>{formatter.format(new Date(version.publishedAt))} · {version.occurrences.length} séance(s)</small></div>
          <Badge variant={index === 0 ? "success" : "default"}>{index === 0 ? "Dernière publication" : "Historique"}</Badge>
          <Link to={"/emploi-du-temps" + query + "&version=" + version.number}>Consulter V{version.number}</Link>
        </li>)}</ul> : <EmptyState title="Aucune version publiée" />}
    </Panel>
    {destination && <Dialog title={transitionLabels[destination]} open onClose={() => setDestination(undefined)}>
      <p>{destination === "published" ? "La publication crée une version consultable indépendamment des futurs brouillons." :
        destination === "draft" ? "Les versions déjà publiées restent consultables pendant la révision." :
          "Les conflits bloquants et les références des séances seront vérifiés."}</p>
      {error && <Alert tone="danger">{error}</Alert>}
      <div className="ui-dialog-actions"><Button variant="outline" onClick={() => setDestination(undefined)}>Annuler</Button>
        <Button onClick={() => {
          try {
            setData(mockSchedule.transition(year.id, plan.status, destination, profile.id));
            setDestination(undefined); setMessage(destination === "published" ? "Planning publié." : "État du planning mis à jour.");
          } catch (failure) { setError((failure as Error).message); }
        }}>Confirmer</Button></div>
    </Dialog>}
  </div>;
}
