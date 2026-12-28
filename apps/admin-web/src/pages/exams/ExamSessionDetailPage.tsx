import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { ExamFormDialog } from "../../features/exams/ExamFormDialog";
import { sessionDates } from "../../features/exams/ExamTables";
import { SessionEditor } from "../../features/exams/SessionEditor";
import { noticePolicies, sessionStatuses, sessionTransitions, type ExamSessionStatus } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";
import { useAdmin } from "../../layouts/AdminLayout";

const labels: Record<ExamSessionStatus, string> = {
  draft: "Revenir au brouillon", planned: "Planifier la session", open: "Ouvrir la session", running: "Démarrer la session",
  ended: "Terminer la session", validated: "Valider la session", archived: "Archiver la session", cancelled: "Annuler la session",
};

export function ExamSessionDetailPage() {
  const { id } = useParams();
  return <ExamSessionDetail id={id ?? ""} key={id} />;
}

function ExamSessionDetail({ id }: { id: string }) {
  const { profile, canEditExams, canPublishExams } = useAdmin();
  const navigate = useNavigate();
  const [data, setData] = useState(mockExams.list);
  const [dialog, setDialog] = useState<"edit" | "period" | "exam" | ExamSessionStatus>();
  const [message, setMessage] = useState("");
  const session = data.sessions.find((entry) => entry.id === id);
  if (!session) return <EmptyState title="Session introuvable" action={<Link to="/examens/sessions">Voir les sessions</Link>} />;
  const current = session;
  const exams = data.exams.filter(({ sessionId }) => sessionId === id);
  const canAddPeriod = canEditExams && ["draft", "planned"].includes(session.status);
  const canAddExam = canEditExams && !!session.periods.length && ["draft", "planned", "open"].includes(session.status);
  const actions = (sessionTransitions[session.status] as ExamSessionStatus[]).filter((next) => next === "planned" ? canEditExams : canPublishExams);
  function refresh(text: string) { setData(mockExams.list()); setMessage(text); }
  const close = () => setDialog(undefined);
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Examens", to: "/examens" }, { label: "Sessions", to: "/examens/sessions" }, { label: session.code }]} />
    <PageHeader title={session.label} description={session.yearId + " · " + session.typeLabel + " · " + sessionDates(session.start, session.end)}
      context={<Badge>{sessionStatuses[session.status]}</Badge>}
      action={canEditExams && session.status === "draft" && <Button variant="outline" onClick={() => setDialog("edit")}>Modifier la session</Button>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Organisation">
      <p>Convocations · {noticePolicies[session.noticePolicy]}</p>
      {session.description && <p>{session.description}</p>}
      <div className="ui-inline">{actions.map((next) => <Button key={next} variant={next === "cancelled" ? "outline" : "primary"} onClick={() => setDialog(next)}>{labels[next]}</Button>)}</div>
    </Panel>
    <Panel title="Périodes d’examen" action={canAddPeriod && <Button variant="outline" onClick={() => setDialog("period")}>Ajouter une période</Button>}>
      {session.periods.length ? <ul className="admin-structure-list">{session.periods.map(({ id: periodId, label, start, end }) =>
        <li key={periodId}><strong>{label}</strong><span>{sessionDates(start, end)}</span></li>)}</ul> : <EmptyState title="Aucune période" />}
    </Panel>
    <Panel title="Examens de la session" action={canAddExam && <Button onClick={() => setDialog("exam")}>Nouvel examen</Button>}>
      {exams.length ? <ul className="admin-structure-list">{exams.map((exam) => <li key={exam.id}>
        <Link to={"/examens/" + exam.id}>{exam.label}</Link><span>{exam.code} · {session.periods.find(({ id: periodId }) => periodId === exam.periodId)?.label}</span>
      </li>)}</ul> : <EmptyState title="Aucun examen dans cette session" />}
    </Panel>
    {dialog === "edit" && <SessionEditor session={session} actorId={profile.id} onClose={close} onChange={() => refresh("Session mise à jour.")} />}
    {dialog === "period" && <ExamFormDialog title="Ajouter une période" onClose={close} onSave={(form) => {
      mockExams.addPeriod(id, current.revision, { label: field(form, "label"), start: field(form, "start"), end: field(form, "end") }, profile.id);
      refresh("Période ajoutée.");
    }}>
      <Input label="Intitulé" name="label" required maxLength={120} />
      <Input label="Début" name="start" type="date" min={session.start} max={session.end} required />
      <Input label="Fin" name="end" type="date" min={session.start} max={session.end} required />
    </ExamFormDialog>}
    {dialog === "exam" && <ExamFormDialog title="Nouvel examen" onClose={close} onSave={(form) => {
      const exam = mockExams.addExam(id, { code: field(form, "code"), label: field(form, "label"), periodId: field(form, "period"),
        description: field(form, "description") }, profile.id);
      navigate("/examens/" + exam.id);
    }}>
      <Input label="Code" name="code" required maxLength={24} />
      <Input label="Intitulé" name="label" required maxLength={120} />
      <Select label="Période" name="period" required>{session.periods.map(({ id: periodId, label }) => <option key={periodId} value={periodId}>{label}</option>)}</Select>
      <Textarea label="Description" name="description" maxLength={500} />
    </ExamFormDialog>}
    {dialog && dialog in labels && <ExamFormDialog title={labels[dialog as ExamSessionStatus]} submit="Confirmer" onClose={close}
      onSave={(form) => {
        mockExams.transitionSession(id, current.revision, dialog as ExamSessionStatus, profile.id, field(form, "reason"));
        refresh("Statut de la session mis à jour.");
      }}>
      {dialog === "cancelled" ? <><p>Les épreuves et convocations de cette session seront annulées.</p><Input label="Motif" name="reason" required maxLength={240} /></> :
        <p>Confirmez le changement d’état de la session.</p>}
    </ExamFormDialog>}
  </div>;
}
