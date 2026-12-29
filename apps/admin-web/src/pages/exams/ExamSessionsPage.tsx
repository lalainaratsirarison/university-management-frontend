import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Breadcrumb, Button, countViews, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, Select } from "@university/ui";
import { ExamNavigation } from "../../features/exams/ExamNavigation";
import { SessionTable } from "../../features/exams/ExamTables";
import { SessionEditor } from "../../features/exams/SessionEditor";
import { mockExams } from "@university/mocks/exams/mockExams";
import { sessionStatuses } from "@university/mocks/exams/examModels";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function ExamSessionsPage() {
  const navigate = useNavigate();
  const { profile, canEditExams } = useAdmin();
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");
  const { sessions } = mockExams.list();
  const filtered = sessions.filter((row) => (!year || row.yearId === year) && normalizeSearch(row.label + " " + row.code).includes(normalizeSearch(query)));
  const visible = filtered.filter((entry) => !status || entry.status === status);
  return <div className="ui-list-page">
    <Breadcrumb items={[{ label: "Examens", to: "/examens" }, { label: "Sessions" }]} />
    <PageHeader title="Sessions d’examen"
      action={canEditExams && <Button onClick={() => setCreating(true)}>Nouvelle session</Button>} />
    <ExamNavigation />
    <ListViews label="Statut de la session" value={status} onChange={setStatus}
      views={countViews(filtered, sessionStatuses, (entry) => entry.status, "Toutes")} />
    <FilterBar result={visible.length + (visible.length > 1 ? " sessions" : " session")}
      onReset={query || year || status ? () => { setQuery(""); setYear(""); setStatus(""); } : undefined}
      search={<SearchInput label="Rechercher une session" value={query} onChange={(event) => setQuery(event.target.value)} />}>
      <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
        <option value="">Toutes les années</option>
        {[...new Set(sessions.map(({ yearId }) => yearId))].map((id) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      <SessionTable key={[year, status, query].join("|")} rows={visible} />
    </ListLayout>
    {creating && <SessionEditor actorId={profile.id} onClose={() => setCreating(false)} onChange={({ id }) => navigate("/examens/sessions/" + id)} />}
  </div>;
}
