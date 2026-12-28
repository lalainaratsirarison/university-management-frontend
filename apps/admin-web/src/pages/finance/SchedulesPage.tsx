import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Badge, Breadcrumb, Button, DataTable, PageHeader, Panel, Select, type Column } from "@university/ui";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { ScheduleEditor } from "../../features/finance/ScheduleEditor";
import { currentSchedule, financeStatuses, formatMoney, type PaymentSchedule } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { useAdmin } from "../../layouts/AdminLayout";

export function SchedulesPage() {
  const { profile, canManageCharges } = useAdmin();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [chargeId, setChargeId] = useState(params.get("charge") ?? "");
  const [creating, setCreating] = useState(canManageCharges && Boolean(chargeId));
  const data = mockFinance.list();
  const eligible = data.charges.filter((row) => row.status === "active" && !row.paidMinor && !currentSchedule(data, row.id));
  const charge = eligible.find(({ id }) => id === chargeId);
  const lookup = new Map(data.charges.map((row) => [row.id, row]));
  const columns: Column<PaymentSchedule>[] = [
    { id: "charge", label: "Charge", render: (row) => <div className="ui-item-copy">
      <Link to={"/finance/echeanciers/" + row.id}>{lookup.get(row.chargeId)?.code ?? row.chargeId} · V{row.version}</Link>
      <small>{lookup.get(row.chargeId)?.studentName}</small></div> },
    { id: "installments", label: "Échéances", render: ({ installments }) => installments.length },
    { id: "total", label: "Montant échelonné", render: ({ chargeId: id, installments }) => {
      const currency = lookup.get(id)?.currency;
      return currency ? formatMoney(installments.reduce((sum, item) => sum + item.amountMinor, 0), currency) : "—";
    } },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "active" ? "success" : "default"}>{financeStatuses[status]}</Badge> },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Échéanciers" }]} />
    <PageHeader title="Échéanciers" description="Répartissez les charges actives en échéances datées."
      action={canManageCharges && <Button disabled={!eligible.length} onClick={() => setCreating(true)}>Nouvel échéancier</Button>} />
    <FinanceNavigation />
    {creating && canManageCharges && <Panel title="Sélection de la charge">
      <Select label="Charge à échelonner" value={chargeId} onChange={(event) => setChargeId(event.target.value)}>
        <option value="">Choisir une charge active</option>
        {eligible.map(({ id, code, studentName, label }) => <option key={id} value={id}>{code} · {studentName} · {label}</option>)}
      </Select>
      {!eligible.length && <p>Aucune nouvelle charge à échelonner.</p>}
    </Panel>}
    <Panel title="Échéanciers enregistrés"><DataTable caption="Échéanciers" rows={data.schedules} columns={columns} rowKey={({ id }) => id} /></Panel>
    {creating && charge && <ScheduleEditor charge={charge} actorId={profile.id} onClose={() => { setCreating(false); setChargeId(""); }}
      onSave={({ id }) => navigate("/finance/echeanciers/" + id)} />}
  </div>;
}
