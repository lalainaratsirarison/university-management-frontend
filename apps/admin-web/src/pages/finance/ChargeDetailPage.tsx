import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, EmptyState, Input, PageHeader, Panel } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { chargeBalance, chargeNet, currentSchedule, dueBalance, financeDay, financeStatuses, formatMoney } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { paymentStatuses } from "@university/mocks/finance/ledgerModels";
import { useAdmin } from "../../layouts/AdminLayout";

export function ChargeDetailPage() {
  const { id } = useParams();
  return <ChargeDetail chargeId={id ?? ""} key={id} />;
}

function ChargeDetail({ chargeId }: { chargeId: string }) {
  const { profile, canManageCharges, canReadStudents } = useAdmin();
  const [action, setAction] = useState<"active" | "cancelled">();
  const [message, setMessage] = useState("");
  const data = mockFinance.list();
  const charge = data.charges.find(({ id }) => id === chargeId);
  if (!charge) return <EmptyState title="Charge introuvable" action={<Link to="/finance/charges">Voir les charges</Link>} />;
  const schedule = currentSchedule(data, charge.id);
  const payments = data.payments.filter(({ allocations }) => allocations.some(({ chargeId: target }) => target === charge.id));
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Charges", to: "/finance/charges" }, { label: charge.code }]} />
    <PageHeader title={charge.code} description={charge.label}
      context={<Badge variant={charge.status === "active" ? "success" : "default"}>{charge.status === "active" ? "Active" : charge.status === "cancelled" ? "Annulée" : "Brouillon"}</Badge>}
      action={canManageCharges && charge.status !== "cancelled" && <div className="ui-inline">
        {charge.status === "draft" && <Button onClick={() => setAction("active")}>Activer la charge</Button>}
        {!charge.paidMinor && <Button variant="outline" onClick={() => setAction("cancelled")}>Annuler la charge</Button>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Origine de la charge">
      <dl className="admin-record-values">
        <div><dt>Étudiant</dt><dd>{canReadStudents ? <Link to={"/etudiants/" + charge.studentId}>{charge.studentName}</Link> : charge.studentName} · {charge.studentId}</dd></div>
        <div><dt>Inscription annuelle</dt><dd>{charge.year} · {charge.program}</dd></div>
        <div><dt>Type de frais</dt><dd>{charge.feeLabel}</dd></div>
        <div><dt>Version du tarif</dt><dd>{charge.tariffCode} · V{charge.tariffVersion}</dd></div>
        <div><dt>Date de référence</dt><dd>{academicDate(charge.referenceDate)}</dd></div>
        <div><dt>Échéance initiale</dt><dd>{academicDate(charge.dueDate)}</dd></div>
      </dl>
      {charge.reason && <p>Motif de l’annulation · {charge.reason}</p>}
    </Panel>
    <Panel title="Montants" action={schedule ? <Link className="ui-button ui-button--outline" to={"/finance/echeanciers/" + schedule.id}>Voir l’échéancier</Link> :
      canManageCharges && charge.status === "active" && !charge.paidMinor && <Link className="ui-button ui-button--outline"
        to={"/finance/echeanciers?charge=" + charge.id}>Préparer un échéancier</Link>}>
      <dl className="admin-record-values">
        <div><dt>Montant unitaire</dt><dd>{formatMoney(charge.unitMinor, charge.currency)}</dd></div>
        <div><dt>Quantité</dt><dd>{charge.quantity}</dd></div>
        <div><dt>Remises</dt><dd>{formatMoney(charge.discountMinor, charge.currency)}</dd></div>
        <div><dt>Pénalités</dt><dd>{formatMoney(charge.penaltyMinor, charge.currency)}</dd></div>
        <div><dt>Montant net</dt><dd>{formatMoney(chargeNet(charge), charge.currency)}</dd></div>
        <div><dt>Montant payé</dt><dd>{formatMoney(charge.paidMinor, charge.currency)}</dd></div>
        <div><dt>Solde</dt><dd>{charge.status === "draft" ? "En attente d’activation" : formatMoney(chargeBalance(charge), charge.currency)}</dd></div>
        <div><dt>Solde en retard</dt><dd>{formatMoney(dueBalance(charge, schedule, financeDay()), charge.currency)}</dd></div>
      </dl>
      <div className="ui-inline">
        <Link to={"/finance/remises?charge=" + charge.id}>Remises de cette charge</Link>
        <Link to={"/finance/penalites?charge=" + charge.id}>Pénalités de cette charge</Link>
      </div>
      {schedule && <p>Échéancier V{schedule.version} · {financeStatuses[schedule.status]}</p>}
    </Panel>
    {payments.length > 0 && <Panel title="Paiements liés à la charge">
      <ul className="admin-structure-list">{payments.map((payment) => {
        const amount = payment.allocations.filter((allocation) => allocation.chargeId === charge.id)
          .reduce((sum, allocation) => sum + allocation.amount - allocation.refunded, 0);
        return <li key={payment.id}><Link to={"/finance/paiements/" + payment.id}>{payment.number}</Link>
          <span>{formatMoney(amount, payment.currency)} · {paymentStatuses[payment.status]}</span></li>;
      })}</ul>
    </Panel>}
    {action && <AdminFormDialog title={action === "active" ? "Activer la charge" : "Annuler la charge"} submit="Confirmer"
      onClose={() => setAction(undefined)} onSave={(form) => {
        mockFinance.changeCharge(charge.id, charge.revision, action, profile.id, field(form, "reason"));
        setMessage(action === "active" ? "Charge activée." : "Charge annulée.");
      }}>
      {action === "cancelled" ? <>
        <p>L’annulation retirera cette charge des montants dus et annulera son échéancier le cas échéant.</p>
        <Input label="Motif" name="reason" required maxLength={240} />
      </> : <p>La charge de {formatMoney(chargeNet(charge), charge.currency)} entrera dans le solde de {charge.studentName}.</p>}
    </AdminFormDialog>}
  </div>;
}
