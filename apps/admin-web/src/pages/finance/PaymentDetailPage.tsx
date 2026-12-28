import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, EmptyState, Input, PageHeader, Panel, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { AllocationFields, readAllocations, type AllocationDraft } from "../../features/finance/AllocationFields";
import { PaymentRefunds } from "../../features/finance/PaymentRefunds";
import { chargeBalance, formatMoney } from "@university/mocks/finance/financeModels";
import { paymentCredit, paymentMethods, paymentStatuses, postedPayment, type Allocation } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { mockPayments } from "@university/mocks/finance/mockPayments";
import { useAdmin } from "../../layouts/AdminLayout";

const actions = { validate: "Valider le paiement", rejected: "Rejeter le paiement", cancelled: "Annuler le paiement",
  receipt: "Émettre un reçu", credit: "Affecter le crédit" } as const;

export function PaymentDetailPage() {
  const { id } = useParams();
  return <PaymentDetail id={id ?? ""} key={id} />;
}

function PaymentDetail({ id }: { id: string }) {
  const navigate = useNavigate();
  const { profile, canValidatePayments, canReadStudents } = useAdmin();
  const [action, setAction] = useState<keyof typeof actions>();
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState<AllocationDraft>({});
  const data = mockFinance.list();
  const payment = data.payments.find((row) => row.id === id);
  if (!payment) return <EmptyState title="Paiement introuvable" action={<Link to="/finance/paiements">Voir les paiements</Link>} />;
  const transaction = payment;
  const receipt = data.receipts.find(({ paymentId }) => paymentId === id);
  const cash = data.cashSessions.find((item) => item.id === payment.cashSessionId);
  const canReverse = payment.status === "validated" && !cash?.closing && !data.refunds.some((row) => row.paymentId === id && row.status !== "rejected");
  const credit = paymentCredit(payment);
  const openCharges = data.charges.filter((row) => row.studentId === payment.studentId && row.currency === payment.currency
    && row.status === "active" && chargeBalance(row) > 0);
  const available = canValidatePayments ? [
    ...(payment.status === "pending" ? ["validate", "rejected"] as const : []),
    ...(canReverse ? ["cancelled"] as const : []),
    ...(postedPayment(payment) && !receipt ? ["receipt"] as const : []),
    ...(credit > 0 && openCharges.length ? ["credit"] as const : []),
  ] : [];
  const columns: Column<Allocation>[] = [
    { id: "charge", label: "Charge", render: ({ chargeId, chargeCode, label }) => <div className="ui-item-copy"><Link to={"/finance/charges/" + chargeId}>{chargeCode}</Link><small>{label}</small></div> },
    { id: "amount", label: "Montant proposé ou affecté", render: ({ amount }) => formatMoney(amount, transaction.currency) },
    { id: "reversed", label: "Remboursé", render: ({ refunded }) => formatMoney(refunded, transaction.currency) },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Paiements", to: "/finance/paiements" }, { label: payment.number }]} />
    <PageHeader title={payment.number} description={payment.studentName + " · " + payment.studentId}
      context={<Badge variant={payment.status === "validated" ? "success" : "default"}>{paymentStatuses[payment.status]}</Badge>}
      action={receipt && <Link className="ui-button ui-button--outline" to={"/finance/recus/" + receipt.id}>Consulter le reçu</Link>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Encaissement simulé">
      <dl className="admin-record-values">
        <div><dt>Montant versé</dt><dd>{formatMoney(payment.amount, payment.currency)}</dd></div>
        <div><dt>Crédit disponible</dt><dd>{formatMoney(credit, payment.currency)}</dd></div>
        <div><dt>Date</dt><dd>{academicDate(payment.date)}</dd></div>
        <div><dt>Mode</dt><dd>{paymentMethods[payment.method]}</dd></div>
        <div><dt>Référence externe</dt><dd>{payment.externalReference || "—"}</dd></div>
        <div><dt>Enregistré par</dt><dd>{payment.receivedBy}</dd></div>
        {payment.validatedBy && <div><dt>Validé par</dt><dd>{payment.validatedBy}</dd></div>}
        {cash && <div><dt>Caisse</dt><dd><Link to={"/finance/caisse/" + cash.id}>Consulter la session</Link></dd></div>}
      </dl>
      {payment.notes && <p>{payment.notes}</p>}
      {payment.reason && <p>Motif · {payment.reason}</p>}
      <div className="ui-inline">
        {available.map((key) => <Button key={key} variant={key === "cancelled" || key === "rejected" ? "outline" : "primary"}
          onClick={() => { setDraft({}); setAction(key); }}>{actions[key]}</Button>)}
        {canReadStudents && <Link to={"/etudiants/" + payment.studentId}>Fiche étudiante</Link>}
      </div>
    </Panel>
    <Panel title="Affectations">
      <DataTable caption="Affectations du paiement" rows={payment.allocations} columns={columns}
        rowKey={(row) => payment.allocations.indexOf(row)} />
    </Panel>
    <PaymentRefunds payment={payment} data={data} onChange={setMessage} />
    {action && <AdminFormDialog title={actions[action]} submit="Confirmer" onClose={() => setAction(undefined)} onSave={(form) => {
      if (action === "validate") mockPayments.validate(id, payment.revision, profile.id);
      else if (action === "receipt") {
        const document = mockPayments.issueReceipt(id, payment.revision, profile.id);
        navigate("/finance/recus/" + document.id);
      } else if (action === "credit") mockPayments.allocateCredit(id, payment.revision, readAllocations(draft), profile.id);
      else mockPayments.stop(id, payment.revision, action, field(form, "reason"), profile.id);
      setMessage("Paiement mis à jour.");
    }}>
      {(action === "rejected" || action === "cancelled") && <Input label="Motif" name="reason" maxLength={250} required />}
      {action === "cancelled" && <p>Les montants affectés seront retirés des charges. Le reçu éventuel restera consultable avec la mention d’annulation.</p>}
      {action === "validate" && <p>Les affectations mettront à jour les soldes et régleront les premières échéances ouvertes.</p>}
      {action === "receipt" && <p>Un numéro de reçu sera réservé pour cet encaissement.</p>}
      {action === "credit" && <AllocationFields charges={openCharges} maximum={credit} draft={draft} onChange={setDraft} />}
    </AdminFormDialog>}
  </div>;
}
