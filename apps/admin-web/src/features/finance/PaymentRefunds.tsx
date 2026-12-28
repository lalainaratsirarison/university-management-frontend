import { useState } from "react";
import { Badge, Button, DataTable, Input, Panel, Select, Textarea, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { useAdmin } from "../../layouts/AdminLayout";
import { field } from "../academic-structure/StructureEditor";
import { formatMoney, parseMoney, type FinanceData } from "@university/mocks/finance/financeModels";
import { paymentMethods, postedPayment, refundStatuses, type Payment, type PaymentMethod, type Refund } from "@university/mocks/finance/ledgerModels";
import { mockPayments } from "@university/mocks/finance/mockPayments";

type Action = { kind: "request" } | { kind: "approved" | "processed" | "rejected"; refund: Refund };

export function PaymentRefunds({ payment, data, onChange }: { payment: Payment; data: FinanceData; onChange: (message: string) => void }) {
  const { profile, canRecordPayments, canValidatePayments } = useAdmin();
  const [action, setAction] = useState<Action>();
  const rows = data.refunds.filter(({ paymentId }) => paymentId === payment.id);
  const remaining = payment.amount - rows.filter(({ status }) => status !== "rejected").reduce((sum, row) => sum + row.amount, 0);
  const titles = { request: "Demander un remboursement", approved: "Approuver le remboursement", processed: "Effectuer le remboursement", rejected: "Rejeter le remboursement" };
  const columns: Column<Refund>[] = [
    { id: "amount", label: "Montant", render: ({ amount, method }) => <div className="ui-item-copy"><strong>{formatMoney(amount, payment.currency)}</strong><small>{paymentMethods[method]}</small></div> },
    { id: "reason", label: "Motif", render: ({ reason, rejection }) => <div className="ui-item-copy"><span>{reason}</span>{rejection && <small>{rejection}</small>}</div> },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "processed" ? "success" : "default"}>{refundStatuses[status]}</Badge> },
  ];
  if (canValidatePayments) columns.push({ id: "actions", label: "Actions", render: (refund) => <div className="ui-inline">
    {refund.status === "requested" && <Button size="sm" onClick={() => setAction({ kind: "approved", refund })}>Approuver</Button>}
    {refund.status === "approved" && <Button size="sm" onClick={() => setAction({ kind: "processed", refund })}>Effectuer</Button>}
    {(refund.status === "requested" || refund.status === "approved") && <Button size="sm" variant="outline" onClick={() => setAction({ kind: "rejected", refund })}>Rejeter</Button>}
  </div> });
  return <Panel title="Remboursements" action={canRecordPayments && postedPayment(payment) && remaining > 0 &&
    <Button variant="outline" onClick={() => setAction({ kind: "request" })}>{titles.request}</Button>}>
    {postedPayment(payment) && <p>Montant disponible pour une nouvelle demande · {formatMoney(remaining, payment.currency)}</p>}
    <DataTable caption="Remboursements du paiement" columns={columns} rows={rows} rowKey={({ id }) => id} />
    {action && <AdminFormDialog title={titles[action.kind]} submit="Confirmer" onClose={() => setAction(undefined)} onSave={(form) => {
      if (action.kind === "request") mockPayments.requestRefund(payment.id, payment.revision, parseMoney(field(form, "amount")),
        field(form, "method") as PaymentMethod, field(form, "reason"), profile.id);
      else mockPayments.changeRefund(action.refund.id, action.refund.revision, action.kind, profile.id, field(form, "reason"));
      onChange("Remboursement mis à jour.");
    }}>
      {action.kind === "request" && <>
        <Input label="Montant à rembourser" name="amount" inputMode="decimal" required />
        <Select label="Mode de remboursement" name="method" defaultValue={payment.method}>
          {Object.entries(paymentMethods).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Select>
      </>}
      {(action.kind === "request" || action.kind === "rejected") && <Textarea label="Motif" name="reason" maxLength={250} required />}
      {action.kind === "processed" && <p>Le remboursement utilisera d’abord le crédit disponible puis réduira les dernières affectations si nécessaire.</p>}
      {action.kind === "approved" && <p>Confirmez l’approbation de la demande. Le remboursement pourra ensuite être exécuté sur la démo.</p>}
    </AdminFormDialog>}
  </Panel>;
}
