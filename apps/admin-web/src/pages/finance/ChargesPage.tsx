import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Alert, Button, countViews, FilterBar, ListLayout, ListViews, PageHeader, SearchInput, Select } from "@university/ui";
import { ChargeGeneration } from "../../features/finance/ChargeGeneration";
import { ChargeTable } from "../../features/finance/ChargeTable";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { useAdmin } from "../../layouts/AdminLayout";

export function ChargesPage() {
  const { profile, canManageCharges } = useAdmin();
  const [params, setParams] = useSearchParams();
  const [creating, setCreating] = useState(() => Boolean(params.get("tarif")) && canManageCharges);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");
  const studentId = params.get("etudiant") ?? undefined;
  const student = studentId && mockStudents.list().find(({ id }) => id === studentId);
  const data = mockFinance.list();
  const filtered = data.charges.filter((row) => (!studentId || row.studentId === studentId) && (!year || row.year === year) && normalizeSearch([row.code, row.studentName, row.studentId, row.label].join(" ")).includes(normalizeSearch(query)));
  const rows = filtered.filter((entry) => !status || entry.status === status);
  return <div className="ui-list-page">
    <PageHeader title="Charges étudiantes" description={student ? student.name + " · " + student.id : undefined}
      action={canManageCharges && <Button onClick={() => setCreating(true)}>Générer des charges</Button>} />
    <FinanceNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <ListViews label="Statut de la charge" value={status} onChange={setStatus}
      views={countViews(filtered, { draft: "Brouillons", active: "Actives", cancelled: "Annulées" }, (entry) => entry.status, "Toutes")} />
    <FilterBar result={rows.length + (rows.length > 1 ? " charges" : " charge")}
      onReset={query || year || status || studentId ? () => { setQuery(""); setYear(""); setStatus(""); setParams({}, { replace: true }); } : undefined}
      search={<SearchInput label="Rechercher une charge" value={query} onChange={(event) => setQuery(event.target.value)} />}>
      <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
        <option value="">Toutes les années</option>
        {[...new Set(data.charges.map((row) => row.year))].map((id) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      <ChargeTable key={[query, year, status, studentId].join("|")} data={data} rows={rows} />
    </ListLayout>
    {creating && <ChargeGeneration actorId={profile.id} initialTariff={params.get("tarif") ?? ""} studentId={studentId}
      onClose={() => setCreating(false)} onSave={(count) => setMessage(count + " charge(s) générée(s).")} />}
  </div>;
}
