import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, PageHeader, Panel, SearchInput, Select } from "@university/ui";
import { ChargeGeneration } from "../../features/finance/ChargeGeneration";
import { ChargeTable } from "../../features/finance/ChargeTable";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { useAdmin } from "../../layouts/AdminLayout";

export function ChargesPage() {
  const { profile, canManageCharges } = useAdmin();
  const [params] = useSearchParams();
  const [creating, setCreating] = useState(() => Boolean(params.get("tarif")) && canManageCharges);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");
  const studentId = params.get("etudiant") ?? undefined;
  const student = studentId && mockStudents.list().find(({ id }) => id === studentId);
  const data = mockFinance.list();
  const rows = data.charges.filter((row) => (!studentId || row.studentId === studentId) && (!year || row.year === year)
    && (!status || row.status === status) && normalizeSearch([row.code, row.studentName, row.studentId, row.label].join(" ")).includes(normalizeSearch(query)));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Charges" }]} />
    <PageHeader title="Charges étudiantes" description={student ? student.name + " · " + student.id : "Préparez les charges à partir des tarifs applicables aux inscriptions."}
      action={canManageCharges && <Button onClick={() => setCreating(true)}>Générer des charges</Button>} />
    <FinanceNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Liste des charges">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher une charge" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
          <option value="">Toutes les années</option>
          {[...new Set(data.charges.map((row) => row.year))].map((id) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option><option value="draft">Brouillons</option><option value="active">Actives</option><option value="cancelled">Annulées</option>
        </Select>
      </div>
      <ChargeTable key={[query, year, status, studentId].join("|")} data={data} rows={rows} />
    </Panel>
    {creating && <ChargeGeneration actorId={profile.id} initialTariff={params.get("tarif") ?? ""} studentId={studentId}
      onClose={() => setCreating(false)} onSave={(count) => setMessage(count + " charge(s) générée(s).")} />}
  </div>;
}
