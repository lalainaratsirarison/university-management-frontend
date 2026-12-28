import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Breadcrumb, Button, EmptyState, PageHeader, Panel } from "@university/ui";
import { PapersTable, sessionDates } from "../../features/exams/ExamTables";
import { PaperEditor } from "../../features/exams/PaperEditor";
import { mockExams } from "@university/mocks/exams/mockExams";
import { useAdmin } from "../../layouts/AdminLayout";

export function ExamDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { profile, canEditExams } = useAdmin();
  const [creating, setCreating] = useState(false);
  const data = mockExams.list();
  const exam = data.exams.find((item) => item.id === id);
  const session = data.sessions.find(({ id: sessionId }) => sessionId === exam?.sessionId);
  const period = session?.periods.find(({ id: periodId }) => periodId === exam?.periodId);
  if (!exam || !session || !period) return <EmptyState title="Examen introuvable" action={<Link to="/examens/sessions">Voir les sessions</Link>} />;
  const editable = canEditExams && ["draft", "planned", "open", "running"].includes(session.status);
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Examens", to: "/examens" }, { label: session.label, to: "/examens/sessions/" + session.id }, { label: exam.code }]} />
    <PageHeader title={exam.label} description={period.label + " · " + sessionDates(period.start, period.end)}
      action={editable && <Button onClick={() => setCreating(true)}>Nouvelle épreuve</Button>} />
    {exam.description && <Panel title="Description"><p>{exam.description}</p></Panel>}
    <Panel title="Épreuves de l’examen"><PapersTable rows={data.papers.filter(({ examId }) => examId === exam.id)} /></Panel>
    {creating && <PaperEditor examId={exam.id} yearId={session.yearId} period={period} actorId={profile.id}
      onChange={(paper) => navigate("/examens/epreuves/" + paper.id)} onClose={() => setCreating(false)} />}
  </div>;
}
