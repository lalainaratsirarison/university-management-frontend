import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, countViews, DataTable, ListLayout, ListViews, PageHeader, type Column } from "@university/ui";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { refundStatuses, type Refund } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";

export function RefundsPage() {
  const [status, setStatus] = useState("");
  const data = mockFinance.list();
  const payments = new Map(data.payments.map((payment) => [payment.id, payment]));
  const columns: Column<Refund>[] = [
    { id: "payment", label: "Paiement", render: ({ paymentId }) => <Link to={"/finance/paiements/" + paymentId}>{payments.get(paymentId)?.number ?? paymentId}</Link> },
    { id: "student", label: "Étudiant", render: ({ paymentId }) => payments.get(paymentId)?.studentName ?? "—" },
    { id: "amount", label: "Montant", render: ({ paymentId, amount }) => {
      const source = payments.get(paymentId);
      return source ? formatMoney(amount, source.currency) : "—";
    } },
    { id: "reason", label: "Motif", render: ({ reason }) => reason },
    { id: "status", label: "Statut", render: ({ status: value }) => <Badge>{refundStatuses[value]}</Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Remboursements" />
    <FinanceNavigation />
    <ListViews label="Statut du remboursement" value={status} onChange={setStatus} views={countViews(data.refunds, refundStatuses, (row) => row.status)} />
    <ListLayout>
      <DataTable key={status} caption="Remboursements" rows={data.refunds.filter((row) => !status || row.status === status)}
        columns={columns} rowKey={({ id }) => id} />
    </ListLayout>
  </div>;
}
