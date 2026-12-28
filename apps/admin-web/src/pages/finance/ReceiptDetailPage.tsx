import { Link, useParams } from "react-router-dom";
import { Badge, Breadcrumb, Button, DataTable, EmptyState, PageHeader, Panel } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { paymentMethods, paymentStatuses, postedPayment } from "@university/mocks/finance/ledgerModels";
import { GenerateDocumentLink } from "../../features/documents/GenerateDocumentLink";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { studentDate } from "@university/mocks/students/models";

export function ReceiptDetailPage() {
  const { id } = useParams();
  const data = mockFinance.list();
  const receipt = data.receipts.find((entry) => entry.id === id);
  const payment = data.payments.find((entry) => entry.id === receipt?.paymentId);
  if (!receipt || !payment) return <EmptyState title="Reçu introuvable" action={<Link to="/finance/recus">Voir les reçus</Link>} />;
  return <div className="ui-dashboard admin-result-print-page">
    <Breadcrumb items={[{ label: "Reçus", to: "/finance/recus" }, { label: receipt.number }]} />
    <PageHeader title={receipt.number} description={payment.studentName}
      action={<div className="ui-inline"><Link to={"/finance/paiements/" + payment.id}>Consulter le paiement</Link>
        <Button variant="outline" onClick={() => window.print()}>Imprimer / PDF</Button>
        {postedPayment(payment) && <GenerateDocumentLink kind="receipt" sourceId={receipt.id} />}</div>} />
    <section className="admin-result-document ui-stack">
      <Panel title="INEDIT Université · Reçu de démonstration" action={<Badge>{paymentStatuses[payment.status]}</Badge>}>
        <dl className="admin-record-values">
          <div><dt>Numéro du reçu</dt><dd>{receipt.number}</dd></div>
          <div><dt>Émis le</dt><dd>{studentDate.format(new Date(receipt.issuedAt))}</dd></div>
          <div><dt>Étudiant</dt><dd>{payment.studentName} · {payment.studentId}</dd></div>
          <div><dt>Paiement</dt><dd>{payment.number} · {academicDate(payment.date)}</dd></div>
          <div><dt>Montant initial</dt><dd>{formatMoney(payment.amount, payment.currency)}</dd></div>
          <div><dt>Mode</dt><dd>{paymentMethods[payment.method]}</dd></div>
          <div><dt>Enregistré par</dt><dd>{payment.receivedBy}</dd></div>
          <div><dt>Validé par</dt><dd>{payment.validatedBy}</dd></div>
        </dl>
        {payment.reason && <p>Motif · {payment.reason}</p>}
        {payment.notes && <p>{payment.notes}</p>}
      </Panel>
      <Panel title="Affectations à l’émission">
        {receipt.lines.length > 0 && <DataTable caption="Lignes du reçu" rows={receipt.lines} pageSize={receipt.lines.length}
          rowKey={(row) => receipt.lines.indexOf(row)} columns={[
            { id: "charge", label: "Charge", render: ({ chargeCode, label }) => chargeCode + " · " + label },
            { id: "amount", label: "Montant", render: ({ amount }) => formatMoney(amount, payment.currency) },
          ]} />}
        {receipt.unallocated > 0 && <p>Crédit à l’émission · {formatMoney(receipt.unallocated, payment.currency)}</p>}
      </Panel>
    </section>
  </div>;
}
