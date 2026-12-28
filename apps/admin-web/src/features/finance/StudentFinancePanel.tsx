import { Link } from "react-router-dom";
import { Panel } from "@university/ui";
import { ChargeTable } from "./ChargeTable";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { formatMoney, type Currency } from "@university/mocks/finance/financeModels";
import { paymentCredit } from "@university/mocks/finance/ledgerModels";

export function StudentFinancePanel({ studentId }: { studentId: string }) {
  const data = mockFinance.list();
  const credits = new Map<Currency, number>();
  for (const payment of data.payments.filter((row) => row.studentId === studentId)) {
    const amount = paymentCredit(payment);
    if (amount > 0) credits.set(payment.currency, (credits.get(payment.currency) ?? 0) + amount);
  }
  return <Panel title="Situation financière" action={<div className="ui-inline">
    <Link className="ui-button ui-button--outline" to={"/finance/charges?etudiant=" + studentId}>Voir les charges de l’étudiant</Link>
    <Link to={"/finance/factures?etudiant=" + studentId}>Factures</Link>
    <Link to={"/finance/paiements?etudiant=" + studentId}>Paiements</Link>
  </div>}>
    {[...credits].map(([currency, amount]) => <p key={currency}>Crédit disponible · {formatMoney(amount, currency)}</p>)}
    <ChargeTable rows={data.charges.filter((charge) => charge.studentId === studentId)} data={data} />
  </Panel>;
}
