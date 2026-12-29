import { useState } from "react";
import { Link } from "react-router-dom";
import { countViews, FilterBar, Input, ListLayout, ListViews, PageHeader, Select } from "@university/ui";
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
  const filtered = papers.filter((paper) => examIds.has(paper.examId) && (!date || paper.date === date))
    .sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
  const ordered = filtered.filter((paper) => !status || paper.status === status);
  return <div className="ui-list-page">
    <PageHeader title="Organisation des examens"
      action={<Link className="ui-button ui-button--primary" to="/examens/sessions">Voir les sessions</Link>} />
    <ExamNavigation />
    <ListViews label="Statut de l’épreuve" value={status} onChange={setStatus}
      views={countViews(filtered, paperStatuses, (entry) => entry.status, "Toutes")} />
    <FilterBar result={ordered.length + (ordered.length > 1 ? " épreuves" : " épreuve")}
      onReset={session || date || status ? () => { setSession(""); setDate(""); setStatus(""); } : undefined}>
      <Select label="Session" value={session} onChange={(event) => setSession(event.target.value)}>
        <option value="">Toutes les sessions</option>
        {sessions.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
      </Select>
      <Input label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
    </FilterBar>
    <ListLayout>
      <PapersTable key={[session, date, status].join("|")} rows={ordered} />
    </ListLayout>
  </div>;
}
