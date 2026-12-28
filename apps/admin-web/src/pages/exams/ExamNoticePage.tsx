import { Link, useParams } from "react-router-dom";
import { Badge, Breadcrumb, Button, EmptyState, PageHeader, Panel } from "@university/ui";
import { GenerateDocumentLink } from "../../features/documents/GenerateDocumentLink";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { noticeStatuses } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";

export function ExamNoticePage() {
  const { id, noticeId } = useParams();
  const paper = mockExams.list().papers.find((entry) => entry.id === id);
  const notice = paper?.notices.find((entry) => entry.id === noticeId);
  if (!paper || !notice) return <EmptyState title="Convocation introuvable" action={<Link to="/examens">Voir les examens</Link>} />;
  return <div className="ui-dashboard admin-result-print-page">
    <Breadcrumb items={[{ label: "Examens", to: "/examens" }, { label: paper.label, to: "/examens/epreuves/" + paper.id }, { label: "Convocation" }]} />
    <PageHeader title={"Convocation de " + notice.name} description={notice.exam}
      action={<div className="ui-inline"><Button variant="outline" onClick={() => window.print()}>Imprimer / PDF</Button>
        {notice.status === "published" && paper.status === "published" && <GenerateDocumentLink kind="notice" sourceId={notice.id} />}</div>} />
    <section className="admin-result-document">
      <Panel title="INEDIT Université" action={<Badge variant={notice.status === "published" ? "success" : "default"}>{noticeStatuses[notice.status]} · V{notice.version}</Badge>}>
        <p>Convocation de démonstration · {notice.exam}</p>
        <dl className="admin-record-values">
          <div><dt>Candidat</dt><dd>{notice.name} · {notice.studentId}</dd></div>
          <div><dt>Formation</dt><dd>{notice.program} · {notice.level} · {notice.yearId}</dd></div>
          <div><dt>Épreuve</dt><dd>{notice.paper} · {notice.subject}</dd></div>
          <div><dt>Date et horaires</dt><dd>{academicDate(notice.date)} · {notice.start} – {notice.end}</dd></div>
          <div><dt>Salle</dt><dd>{notice.room} · {notice.location}</dd></div>
          <div><dt>Place</dt><dd>{notice.seat}</dd></div>
        </dl>
        {notice.instructions && <p>{notice.instructions}</p>}
      </Panel>
    </section>
  </div>;
}
