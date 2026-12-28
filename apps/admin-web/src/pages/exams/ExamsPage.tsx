import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ClipboardList, Send } from "lucide-react";
import { Breadcrumb, Input, PageHeader, Panel, Select } from "@university/ui";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { ExamNavigation } from "../../features/exams/ExamNavigation";
import { PapersTable } from "../../features/exams/ExamTables";
import { paperStatuses } from "@university/mocks/exams/examModels";
import { mockExams } from "@university/mocks/exams/mockExams";

export function ExamsPage() {
  const { sessions, exams, papers } = mockExams.list();
  const [session, setSession] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const examIds = new Set(exams.filter(({ sessionId }) => !session || sessionId === session).map(({ id }) => id));
  const ordered = papers.filter((paper) => examIds.has(paper.examId) && (!date || paper.date === date) && (!status || paper.status === status))
    .sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Pédagogie" }, { label: "Examens" }]} />
    <PageHeader title="Organisation des examens" description="Suivez les sessions, la planification des épreuves et la publication des convocations."
      action={<Link className="ui-button ui-button--primary" to="/examens/sessions">Voir les sessions</Link>} />
    <ExamNavigation />
    <section className="ui-metrics admin-configuration-metrics" aria-label="Indicateurs des examens">
      <ConfigurationMetric label="Sessions" value={String(sessions.length)} icon={CalendarDays} tone="ink" />
      <ConfigurationMetric label="Épreuves à préparer" value={String(papers.filter(({ status }) => status === "draft").length)} icon={ClipboardList} />
      <ConfigurationMetric label="Épreuves publiées" value={String(papers.filter(({ status }) => status === "published").length)} icon={Send} />
    </section>
    <Panel title="Calendrier des épreuves">
      <div className="admin-settings-fields">
        <Select label="Session" value={session} onChange={(event) => setSession(event.target.value)}>
          <option value="">Toutes les sessions</option>
          {sessions.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </Select>
        <Input label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(paperStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
      </div>
      <PapersTable key={[session, date, status].join("|")} rows={ordered} />
    </Panel>
  </div>;
}
