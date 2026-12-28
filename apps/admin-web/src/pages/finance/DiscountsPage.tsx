import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, Input, PageHeader, Panel, Select, Textarea, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { chargeBalance, formatMoney, parseMoney } from "@university/mocks/finance/financeModels";
import { discountKinds, discountStatuses, type Discount } from "@university/mocks/finance/financeOperations";
import { mockAdjustments } from "@university/mocks/finance/mockAdjustments";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { useAdmin } from "../../layouts/AdminLayout";

type Action = "request" | { decision: "approved" | "rejected"; item: Discount };

export function DiscountsPage() {
  const { profile, canRequestDiscount, canApproveDiscount } = useAdmin();
  const [params] = useSearchParams();
  const chargeId = params.get("charge");
  const [action, setAction] = useState<Action>();
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState<Discount["kind"]>("fixed");
  const [message, setMessage] = useState("");
  const data = mockFinance.list();
  const charges = data.charges.filter((item) => item.status === "active" && chargeBalance(item) > 0);
  const rows = data.discounts.filter((item) => (!chargeId || item.chargeId === chargeId) && (!status || item.status === status));
  const columns: Column<Discount>[] = [
    { id: "charge", label: "Charge", render: (item) => {
      const charge = data.charges.find(({ id }) => id === item.chargeId);
      return charge && <div className="ui-item-copy"><Link to={"/finance/charges/" + charge.id}>{charge.code}</Link><small>{charge.studentName} · {charge.year}</small></div>;
    } },
    { id: "amount", label: "Remise", render: (item) => {
      const charge = data.charges.find(({ id }) => id === item.chargeId);
      return charge ? formatMoney(item.amount, charge.currency) : "—";
    } },
    { id: "reason", label: "Motif et décision", render: ({ reason, decision }) => <div className="ui-item-copy"><span>{reason}</span>{decision && <small>{decision}</small>}</div> },
    { id: "status", label: "Statut", render: ({ status: state }) => <Badge variant={state === "approved" ? "success" : state === "requested" ? "warning" : "default"}>{discountStatuses[state]}</Badge> },
  ];
  if (canApproveDiscount) columns.push({ id: "action", label: "Actions", render: (item) => item.status === "requested" && <div className="ui-inline">
    <Button size="sm" onClick={() => setAction({ decision: "approved", item })}>Approuver</Button>
    <Button size="sm" variant="outline" onClick={() => setAction({ decision: "rejected", item })}>Refuser</Button>
  </div> });
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Remises" }]} />
    <PageHeader title="Remises et exonérations" description="Demandez une réduction du montant dû et suivez sa décision."
      action={canRequestDiscount && <Button disabled={!charges.length} onClick={() => { setKind("fixed"); setAction("request"); }}>Demander une remise</Button>} />
    <FinanceNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Demandes de remise">
      <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="">Tous les statuts</option>
        {Object.entries(discountStatuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <DataTable key={status} caption="Remises et exonérations" columns={columns} rows={rows} rowKey={({ id }) => id} />
    </Panel>
    {action === "request" && <AdminFormDialog title="Demander une remise" onClose={() => setAction(undefined)} onSave={(form) => {
      mockAdjustments.requestDiscount(field(form, "charge"), kind, parseMoney(field(form, "value")), field(form, "reason"), profile.id);
      setMessage("Demande enregistrée.");
    }}>
      <Select label="Charge concernée" name="charge" defaultValue={chargeId ?? ""} required>
        <option value="">Choisir une charge</option>
        {charges.map((item) => <option key={item.id} value={item.id}>{item.code} · {item.studentName} · {formatMoney(chargeBalance(item), item.currency)}</option>)}
      </Select>
      <Select label="Calcul" value={kind} onChange={(event) => setKind(event.target.value as Discount["kind"])}>
        {Object.entries(discountKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </Select>
      <Input label={kind === "rate" ? "Pourcentage" : "Montant de la remise"} name="value" inputMode="decimal" required
        helperText={kind === "rate" ? "100 % correspond à une exonération totale des frais." : undefined} />
      <Textarea label="Motif" name="reason" required maxLength={250} />
    </AdminFormDialog>}
    {action && action !== "request" && <AdminFormDialog title={action.decision === "approved" ? "Approuver la remise" : "Refuser la remise"}
      submit="Confirmer" onClose={() => setAction(undefined)} onSave={(form) => {
        mockAdjustments.decideDiscount(action.item.id, action.item.revision, action.decision, field(form, "comment"), profile.id);
        setMessage(action.decision === "approved" ? "Remise approuvée. Les montants dus ont été mis à jour." : "Remise refusée.");
      }}>
      <p>{action.item.reason}</p>
      <Textarea label="Motif de la décision" name="comment" required maxLength={250} />
    </AdminFormDialog>}
  </div>;
}
