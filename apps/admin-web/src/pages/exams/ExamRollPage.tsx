import { Link, useParams } from "react-router-dom";
import { EmptyState } from "@university/ui";
import { AttendanceSheetView } from "../../../../shared/attendance/AttendanceSheetView";
import { useAttendanceView } from "../../features/attendance/useAttendanceView";
import { examAttendanceSource, openExamRoll } from "@university/mocks/exams/examAttendance";
import { activeCandidates } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";
import { useAdmin } from "../../layouts/AdminLayout";

export function ExamRollPage() {
  const { id } = useParams();
  const { canReadAttendance } = useAdmin();
  const view = useAttendanceView();
  if (!canReadAttendance) return <EmptyState title="Accès à l’émargement réservé" action={<Link to="/examens">Voir les examens</Link>} />;
  let details: ReturnType<typeof mockExams.paperDetails>;
  try { details = mockExams.paperDetails(id ?? ""); } catch {
    return <EmptyState title="Épreuve introuvable" action={<Link to="/examens">Voir les examens</Link>} />;
  }
  const { paper, session } = details;
  if (paper.status !== "published") return <EmptyState title="Publiez l’épreuve pour accéder à l’émargement"
    action={<Link to={"/examens/epreuves/" + paper.id}>Revenir à l’épreuve</Link>} />;
  const source = examAttendanceSource(paper);
  const candidates = activeCandidates(paper).map(({ studentId, name, roomId, seat }) => ({
    studentId, name, place: [paper.rooms.find((room) => room.roomId === roomId)?.label, seat].filter(Boolean).join(" · "),
  }));
  return <AttendanceSheetView key={paper.id} id={source.occurrence.id} {...view} exam={{
    paperId: paper.id, source, candidates, editable: session.status === "running",
    correctable: (session.status === "running" || session.status === "ended") && !paper.collection?.transmitted,
    authorize: (correction) => {
      const current = mockExams.paperDetails(paper.id);
      const allowed = current.paper.status === "published" && (correction
        ? ["running", "ended"].includes(current.session.status) && !current.paper.collection?.transmitted
        : current.session.status === "running");
      if (!allowed) throw new Error("L’émargement est désormais en consultation.");
    },
    open: (actor) => openExamRoll(paper.id, paper.revision, actor),
  }} />;
}
