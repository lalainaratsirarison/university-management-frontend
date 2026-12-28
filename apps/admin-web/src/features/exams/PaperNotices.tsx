import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Button, DataTable, EmptyState, Panel, type Column } from "@university/ui";
import { ExamFormDialog } from "./ExamFormDialog";
import { noticePolicies, noticeStatuses, type ExamNotice, type ExamPaper, type ExamSession } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";

export function PaperNotices({ paper, session, actorId, canEdit, canPublish, onChange }: {
  paper: ExamPaper; session: ExamSession; actorId: string; canEdit: boolean; canPublish: boolean; onChange: (paper: ExamPaper) => void;
}) {
  const [action, setAction] = useState<"generate" | "publish">();
  const current = paper.notices.filter(({ version, status }) => version === paper.version && status !== "cancelled");
  const available = session.noticePolicy !== "disabled" && (paper.status === "ready" || paper.status === "published")
    && ["draft", "planned", "open", "running"].includes(session.status);
  const label = action === "generate" ? "Générer les convocations" : "Publier les convocations";
  const columns: Column<ExamNotice>[] = [
    { id: "name", label: "Étudiant", render: (row) => <div className="ui-item-copy"><Link to={"/examens/epreuves/" + paper.id + "/convocations/" + row.id}>{row.name}</Link><small>{row.studentId}</small></div> },
    { id: "place", label: "Salle et place", render: ({ room, seat }) => room + " · " + seat },
    { id: "status", label: "Statut", render: ({ status, version }) => <Badge variant={status === "published" ? "success" : "default"}>{noticeStatuses[status]} · V{version}</Badge> },
  ];
  return <Panel title="Convocations" action={<Badge>{noticePolicies[session.noticePolicy]}</Badge>}>
    {available && <div className="ui-inline">
      {canEdit && !current.length && <Button onClick={() => setAction("generate")}>Générer les convocations</Button>}
      {canPublish && current.some(({ status }) => status === "generated") && <Button onClick={() => setAction("publish")}>Publier les convocations</Button>}
    </div>}
    {paper.notices.length ? <DataTable caption="Convocations de l’épreuve" columns={columns} rows={paper.notices} rowKey={({ id }) => id} /> :
      <EmptyState title={session.noticePolicy === "disabled" ? "Convocations désactivées" : "Aucune convocation générée"}
        description={session.noticePolicy === "disabled" ? "La planification et la publication de l’épreuve restent disponibles." : "Validez la liste, les salles et le placement pour préparer les convocations."} />}
    {action && <ExamFormDialog title={label} submit="Confirmer" onClose={() => setAction(undefined)}
      onSave={() => onChange(action === "generate" ? mockExams.generateNotices(paper.id, paper.revision, actorId) :
        mockExams.publishNotices(paper.id, paper.revision, actorId))}>
      <p>{action === "generate" ? "Une convocation sera générée pour chaque candidat placé." : "Les convocations générées pour cette version seront publiées sur la démo."}</p>
    </ExamFormDialog>}
  </Panel>;
}
