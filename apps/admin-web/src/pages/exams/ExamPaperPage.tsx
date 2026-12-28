import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Tabs } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { field } from "../../features/academic-structure/StructureEditor";
import { ExamFormDialog } from "../../features/exams/ExamFormDialog";
import { PaperCandidates } from "../../features/exams/PaperCandidates";
import { PaperCopies } from "../../features/exams/PaperCopies";
import { PaperCorrections } from "../../features/exams/PaperCorrections";
import { PaperEditor } from "../../features/exams/PaperEditor";
import { PaperIncidents } from "../../features/exams/PaperIncidents";
import { PaperNotices } from "../../features/exams/PaperNotices";
import { PaperRooms } from "../../features/exams/PaperRooms";
import { examIssues } from "@university/mocks/exams/examConflicts";
import { examAttendance } from "@university/mocks/exams/examAttendance";
import { paperStatuses, type ExamPaper } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";
import { mockEvaluations } from "@university/mocks/evaluations/mockEvaluations";
import { studentDate } from "@university/mocks/students/models";
import { useAdmin } from "../../layouts/AdminLayout";

const actions = { draft: "Rouvrir la planification", ready: "Valider l’épreuve", published: "Publier l’épreuve", cancelled: "Annuler l’épreuve" } as const;

export function ExamPaperPage() {
  const { id } = useParams();
  return <PaperDetail id={id ?? ""} key={id} />;
}

function PaperDetail({ id }: { id: string }) {
  const { profile, canEditExams, canPublishExams, canReadEvaluations, canReadAttendance } = useAdmin();
  const [data, setData] = useState(mockExams.list);
  const [dialog, setDialog] = useState<"edit" | keyof typeof actions>();
  const [message, setMessage] = useState("");
  const paper = data.papers.find((item) => item.id === id);
  const exam = data.exams.find(({ id: examId }) => examId === paper?.examId);
  const session = data.sessions.find(({ id: sessionId }) => sessionId === exam?.sessionId);
  const period = session?.periods.find(({ id: periodId }) => periodId === exam?.periodId);
  if (!paper || !exam || !session || !period) return <EmptyState title="Épreuve introuvable" action={<Link to="/examens">Voir les examens</Link>} />;
  const sessionOpen = ["draft", "planned", "open", "running"].includes(session.status);
  const active = paper.status === "published" && (session.status === "running" || session.status === "ended");
  const started = Boolean(paper.collection || paper.incidents?.length || examAttendance(paper.id));
  const editable = canEditExams && sessionOpen && paper.status === "draft";
  const issues = paper.status === "draft" || paper.status === "ready" ? examIssues(paper, data) : undefined;
  const evaluation = paper.evaluationId && mockEvaluations.list().find(({ id: evalId }) => evalId === paper.evaluationId);
  const available: (keyof typeof actions)[] = [];
  if (editable) available.push("ready");
  if (sessionOpen && canPublishExams && paper.status === "ready") available.push("published", "draft");
  if (sessionOpen && canPublishExams && paper.status === "published" && !started) available.push("draft");
  if (sessionOpen && canPublishExams && paper.status !== "cancelled" && !started) available.push("cancelled");
  function updated(next: ExamPaper) {
    setData(mockExams.list());
    setMessage(next.history[0]?.action ?? "Épreuve mise à jour.");
  }
  const shared = { paper, actorId: profile.id, editable, onChange: updated };
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Examens", to: "/examens" }, { label: exam.label, to: "/examens/" + exam.id }, { label: paper.label }]} />
    <PageHeader title={paper.label} description={[paper.subject, academicDate(paper.date), paper.start + " – " + paper.end].join(" · ")}
      context={<Badge variant={paper.status === "published" ? "success" : "default"}>{paperStatuses[paper.status]} · V{paper.version}</Badge>}
      action={<div className="ui-inline">
        {editable && <Button variant="outline" onClick={() => setDialog("edit")}>Modifier la planification</Button>}
        {canReadAttendance && paper.status === "published" && <Link className="ui-button ui-button--outline"
          to={"/examens/epreuves/" + paper.id + "/emargement"}>Émargement</Link>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Tabs label="Rubriques de l’épreuve" tabs={[
      { id: "overview", label: "Planification", content: <div className="ui-stack">
        <Panel title="Préparation de l’épreuve">
          <dl className="admin-record-values">
            <div><dt>Formation</dt><dd>{paper.program} · {paper.level}</dd></div>
            <div><dt>Public</dt><dd>{paper.targets.map(({ label }) => label).join(", ")}</dd></div>
            <div><dt>Évaluation associée</dt><dd>{evaluation ? canReadEvaluations ? <Link to={"/evaluations/" + evaluation.id}>{evaluation.title}</Link> : evaluation.title : "—"}</dd></div>
          </dl>
          {paper.instructions && <p>{paper.instructions}</p>}
          <div className="ui-inline">{available.map((action) => <Button key={action} variant={action === "ready" || action === "published" ? "primary" : "outline"}
            onClick={() => setDialog(action)}>{actions[action]}</Button>)}</div>
        </Panel>
        {issues && <Panel title="Contrôles de planification">
          {issues.errors.length || issues.warnings.length ? <div className="ui-stack">
            {!!issues.errors.length && <Alert tone="danger"><ul>{issues.errors.map((issue) => <li key={issue}>{issue}</li>)}</ul></Alert>}
            {!!issues.warnings.length && <Alert tone="info"><ul>{issues.warnings.map((issue) => <li key={issue}>{issue}</li>)}</ul></Alert>}
          </div> : <Alert tone="success">Les contrôles de planification sont satisfaits.</Alert>}
        </Panel>}
      </div> },
      { id: "candidates", label: "Candidats", content: <PaperCandidates {...shared} /> },
      { id: "rooms", label: "Salles et surveillance", content: <PaperRooms {...shared} /> },
      { id: "notices", label: "Convocations", content: <PaperNotices paper={paper} session={session} actorId={profile.id} canEdit={canEditExams} canPublish={canPublishExams} onChange={updated} /> },
      { id: "incidents", label: "Incidents", content: <PaperIncidents paper={paper} active={active} onChange={updated} /> },
      { id: "copies", label: "Copies", content: <PaperCopies paper={paper} active={active} onChange={updated} /> },
      { id: "corrections", label: "Corrections", content: <PaperCorrections paper={paper} active={active} onChange={updated} /> },
      { id: "history", label: "Historique", content: <Panel title="Journal de l’épreuve">
        <ul className="admin-structure-list">{paper.history.map(({ id: eventId, action, at, actorId }) =>
          <li key={eventId}><strong>{action}</strong><span>{studentDate.format(new Date(at))} · {actorId}</span></li>)}</ul>
      </Panel> },
    ]} />
    {dialog === "edit" && <PaperEditor paper={paper} examId={exam.id} period={period} yearId={session.yearId} actorId={profile.id}
      onChange={updated} onClose={() => setDialog(undefined)} />}
    {dialog && dialog !== "edit" && <ExamFormDialog title={actions[dialog]} submit="Confirmer" onClose={() => setDialog(undefined)}
      onSave={(form) => updated(mockExams.transitionPaper(paper.id, paper.revision, dialog, profile.id, field(form, "reason")))}>
      {dialog === "draft" || dialog === "cancelled" ?
        <><p>Les convocations de la version actuelle seront annulées.</p><Input label="Motif" name="reason" maxLength={240} required /></> :
        <p>{dialog === "ready" ? "La liste, les salles et les conflits seront contrôlés." : "Le créneau et les affectations de cette version seront publiés sur la démo."}</p>}
    </ExamFormDialog>}
  </div>;
}
