import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Breadcrumb, Button, PageHeader, Panel, SearchInput, Select } from "@university/ui";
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
  const visible = sessions.filter((row) => (!year || row.yearId === year) && (!status || row.status === status)
    && normalizeSearch(row.label + " " + row.code).includes(normalizeSearch(query)));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Examens", to: "/examens" }, { label: "Sessions" }]} />
    <PageHeader title="Sessions d’examen" description="Organisez les périodes et les examens par année universitaire."
      action={canEditExams && <Button onClick={() => setCreating(true)}>Nouvelle session</Button>} />
    <ExamNavigation />
    <Panel title="Liste des sessions">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher une session" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
          <option value="">Toutes les années</option>
          {[...new Set(sessions.map(({ yearId }) => yearId))].map((id) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(sessionStatuses).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Select>
      </div>
      <SessionTable key={[year, status, query].join("|")} rows={visible} />
    </Panel>
    {creating && <SessionEditor actorId={profile.id} onClose={() => setCreating(false)} onChange={({ id }) => navigate("/examens/sessions/" + id)} />}
  </div>;
}
