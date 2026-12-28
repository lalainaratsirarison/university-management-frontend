import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ClipboardCheck, GraduationCap, TriangleAlert } from "lucide-react";
import { Alert, Badge, Breadcrumb, Button, EmptyState, PageHeader, Panel } from "@university/ui";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { JuryActions } from "../../features/results/JuryActions";
import { JuryStudentDialog } from "../../features/results/JuryStudentDialog";
import { mockResults } from "@university/mocks/results/mockResults";
import { SemesterTable } from "../../features/results/ResultTables";
import { juryStatuses, type Jury, type SemesterResult } from "@university/mocks/results/resultModels";
import { studentDate } from "@university/mocks/students/models";

export function JuryDetailPage() {
  const { id } = useParams();
  const jury = mockResults.list().juries.find((entry) => entry.id === id);
  return jury ? <JuryDetail key={jury.id} initial={jury} /> : <EmptyState title="Délibération introuvable" action={<Link to="/jurys">Voir les jurys</Link>} />;
}

function JuryDetail({ initial }: { initial: Jury }) {
  const [jury, setJury] = useState(initial);
  const [student, setStudent] = useState<SemesterResult>();
  const [message, setMessage] = useState("");
  const { scope, rule } = jury;
  const incomplete = jury.rows.filter(({ ready }) => !ready).length;
  function updated(next: Jury) {
    setJury(next);
    setMessage("Délibération enregistrée.");
  }
  return <div className="ui-dashboard admin-result-print-page">
    <Breadcrumb items={[{ label: "Jurys", to: "/jurys" }, { label: scope.cohort }]} />
    <PageHeader title="Délibération du jury" description={[scope.program, scope.level, scope.cohort, scope.period, scope.year].join(" · ")}
      context={<Badge variant={jury.status === "published" ? "success" : "default"}>{juryStatuses[jury.status]} · V{jury.version}</Badge>}
      action={jury.status !== "draft" && <div className="ui-inline">
        <Button variant="outline" onClick={() => window.print()}>Imprimer le procès-verbal</Button>
        {jury.status === "published" && <Link className="ui-button ui-button--primary" to={"/bulletins?jury=" + jury.id}>Voir les bulletins</Link>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <section className="ui-metrics admin-configuration-metrics" aria-label="État du jury">
      <ConfigurationMetric label="Étudiants" value={String(jury.rows.length)} icon={GraduationCap} tone="ink" />
      <ConfigurationMetric label="Dossiers prêts" value={String(jury.rows.length - incomplete)} icon={ClipboardCheck} />
      <ConfigurationMetric label="Dossiers incomplets" value={String(incomplete)} icon={TriangleAlert} />
    </section>
    <Panel title="Préparation et publication">
      <p>{rule.compensation ? "Compensation par UE à partir de 10 / 20" : "Seuil propre à chaque matière"} · {rule.unjustifiedAsZero ? "Absence non justifiée comptée à zéro" : "Absences non justifiées à traiter"} · Programme V{scope.version}</p>
      {jury.reason && <p>Révision · {jury.reason}</p>}
      {!!incomplete && <Alert tone="info">Consultez les dossiers incomplets pour retrouver les notes à publier ou les absences à traiter.</Alert>}
      <JuryActions jury={jury} onChange={updated} />
    </Panel>
    <section className="admin-result-document">
      <Panel title="Décisions du jury par étudiant">
        {jury.validatedAt && <div className="ui-stack">
          <p className="admin-result-print-only">INEDIT Université · Procès-verbal de démonstration V{jury.version} · {scope.program} · {scope.level} · {scope.cohort} · {scope.period} · {scope.year}</p>
          <p>Validation du {studentDate.format(new Date(jury.validatedAt))} · Membres du jury · {jury.members}</p>
        </div>}
        <div className="admin-result-screen-only"><SemesterTable rows={jury.rows} edit={setStudent} /></div>
        {jury.validatedAt && <div className="admin-result-print-only"><SemesterTable rows={jury.rows} complete /></div>}
      </Panel>
    </section>
    {student && <JuryStudentDialog jury={jury} row={student} onClose={() => setStudent(undefined)} onSave={updated} />}
  </div>;
}
