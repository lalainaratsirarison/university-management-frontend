import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, EmptyState, Input, PageHeader, Panel, Textarea, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { formatMoney, parseMoney } from "@university/mocks/finance/financeModels";
import { cashTotals } from "@university/mocks/finance/financeOperations";
import { paymentStatuses } from "@university/mocks/finance/ledgerModels";
import { mockCash } from "@university/mocks/finance/mockCash";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { useAdmin } from "../../layouts/AdminLayout";

export function CashSessionDetailPage() {
  const { id } = useParams();
  const { profile, accounts, canOperateCash, canSuperviseCash, canRecordPayments } = useAdmin();
  const [closing, setClosing] = useState(false);
  const [message, setMessage] = useState("");
  const data = mockFinance.list();
  const session = data.cashSessions.find((item) => item.id === id);
  if (!session) return <EmptyState title="Session introuvable" action={<Link to="/finance/caisse">Retour aux caisses</Link>} />;
  const operator = accounts.find((item) => item.id === session.operatorId);
  const own = session.operatorId === profile.id;
  const cash = cashTotals(data, session);
  const money = (value: number) => formatMoney(value, session.currency);
  const payments = data.payments.filter(({ cashSessionId }) => cashSessionId === session.id);
  const refunds = data.refunds.filter(({ cashSessionId }) => cashSessionId === session.id);
  const rows = [
    ...payments.map((item) => ({ key: item.id, number: item.number, paymentId: item.id, amount: item.amount, type: "Encaissement", status: paymentStatuses[item.status] })),
    ...refunds.map((item) => ({ key: item.id, number: data.payments.find(({ id: pid }) => pid === item.paymentId)?.number ?? item.paymentId,
      paymentId: item.paymentId, amount: -item.amount, type: "Remboursement", status: "Effectué" })),
  ];
  const columns: Column<typeof rows[number]>[] = [
    { id: "number", label: "Paiement", render: (row) => <Link to={"/finance/paiements/" + row.paymentId}>{row.number}</Link> },
    { id: "type", label: "Mouvement", render: ({ type }) => type },
    { id: "amount", label: "Montant", render: ({ amount }) => money(amount) },
    { id: "status", label: "Statut", render: ({ status }) => status },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Caisse", to: "/finance/caisse" }, { label: "Session" }]} />
    <PageHeader title={"Caisse · " + session.currency} description={operator ? operator.firstName + " " + operator.lastName : session.operatorId}
      context={<Badge variant={session.closing ? "default" : "success"}>{session.closing ? "Clôturée" : "Ouverte"}</Badge>}
      action={!session.closing && <div className="ui-inline">
        {canRecordPayments && own && <Link className="ui-button ui-button--outline" to={"/finance/paiements/nouveau?devise=" + session.currency}>Enregistrer un encaissement</Link>}
        {(canSuperviseCash || (canOperateCash && own)) && <Button onClick={() => setClosing(true)}>Clôturer la caisse</Button>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Comptage et rapprochement">
      <dl className="admin-record-values">
        <div><dt>Fonds d’ouverture</dt><dd>{money(session.opening)}</dd></div>
        <div><dt>Encaissements validés</dt><dd>{money(cash.incoming)}</dd></div>
        <div><dt>Remboursements effectués</dt><dd>{money(cash.outgoing)}</dd></div>
        <div><dt>Montant théorique</dt><dd>{money(session.closing?.expected ?? cash.expected)}</dd></div>
        {session.closing && <>
          <div><dt>Montant compté</dt><dd>{money(session.closing.counted)}</dd></div>
          <div><dt>Écart</dt><dd>{money(session.closing.difference)}</dd></div>
          {session.closing.reason && <div><dt>Justification</dt><dd>{session.closing.reason}</dd></div>}
        </>}
      </dl>
    </Panel>
    <Panel title="Mouvements de la session"><DataTable caption="Mouvements de caisse" rows={rows} columns={columns} rowKey={({ key }) => key} /></Panel>
    {closing && <AdminFormDialog title="Clôturer la caisse" submit="Confirmer" onClose={() => setClosing(false)} onSave={(form) => {
      mockCash.close(session.id, parseMoney(field(form, "counted")), field(form, "reason"), profile.id, canSuperviseCash);
      setMessage("Caisse clôturée.");
    }}>
      <p>Montant attendu · {money(cash.expected)}</p>
      <Input label="Montant réellement compté" name="counted" inputMode="decimal" required />
      <Textarea label="Justification de l’écart" name="reason" maxLength={250} helperText="Motif obligatoire lorsque le montant compté diffère du montant théorique." />
    </AdminFormDialog>}
  </div>;
}
