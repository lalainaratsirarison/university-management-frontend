import { useState } from "react";
import { Link } from "react-router-dom";
import { DataTable, FilterBar, PageHeader, Panel, Select, type Column } from "@university/ui";
import { ConfigurationMetric } from "../../features/administration/ConfigurationMetric";
import { mockAcademicYears } from "@university/mocks/academic-years/mockAcademicYears";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { chargeBalance, chargeNet, currentSchedule, dueBalance, financeDay, formatMoney, type Currency } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { paymentCredit } from "@university/mocks/finance/ledgerModels";

type CurrencySummary = { currency: Currency; due: number; paid: number; balance: number; overdue: number; credit: number };

export function FinancePage() {
  const data = mockFinance.list();
  const today = financeDay();
  const [year, setYear] = useState("");
  const charges = data.charges.filter((charge) => !year || charge.year === year);
  const active = charges.filter(({ status }) => status === "active");
  const overdue = active.filter((charge) => dueBalance(charge, currentSchedule(data, charge.id), today) > 0);
  const totals = new Map<Currency, CurrencySummary>();
  function totalFor(currency: Currency) {
    let entry = totals.get(currency);
    if (!entry) {
      entry = { currency, due: 0, paid: 0, balance: 0, overdue: 0, credit: 0 };
      totals.set(currency, entry);
    }
    return entry;
  }
  for (const charge of active) {
    const entry = totalFor(charge.currency);
    entry.due += chargeNet(charge);
    entry.paid += charge.paidMinor;
    entry.balance += chargeBalance(charge);
    entry.overdue += dueBalance(charge, currentSchedule(data, charge.id), today);
  }
  if (!year) for (const payment of data.payments) {
    const credit = paymentCredit(payment);
    if (credit > 0) totalFor(payment.currency).credit += credit;
  }
  const columns: Column<CurrencySummary>[] = [
    { id: "currency", label: "Devise", render: ({ currency }) => currency },
    { id: "due", label: "Montant appelé", render: ({ due, currency }) => formatMoney(due, currency) },
    { id: "paid", label: "Paiements affectés", render: ({ paid, currency }) => formatMoney(paid, currency) },
    { id: "balance", label: "Solde à recouvrer", render: ({ balance, currency }) => formatMoney(balance, currency) },
    { id: "overdue", label: "Dont en retard", render: ({ overdue: value, currency }) => formatMoney(value, currency) },
  ];
  if (!year) columns.push({ id: "credit", label: "Crédit non affecté", render: ({ credit, currency }) => formatMoney(credit, currency) });
  return <div className="ui-list-page">
    <PageHeader title="Scolarité financière"
      action={<Link className="ui-button ui-button--primary" to="/finance/charges">Voir les charges</Link>} />
    <FinanceNavigation />
    <FilterBar result={active.length + (active.length > 1 ? " charges actives" : " charge active")}>
      <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
        <option value="">Toutes les années</option>
        {mockAcademicYears.list().map(({ id }) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <section className="admin-figures" aria-label="Indicateurs financiers">
      <ConfigurationMetric label="Brouillons à traiter" value={String(charges.filter(({ status }) => status === "draft").length)} />
      <ConfigurationMetric label="Charges en retard" value={String(overdue.length)} />
    </section>
    <Panel title="Soldes par devise" action={<Link className="ui-button ui-button--outline" to="/finance/impayes">Voir les impayés</Link>}>
      <DataTable caption="Soldes par devise" columns={columns} rows={[...totals.values()]} rowKey={({ currency }) => currency} />
    </Panel>
  </div>;
}
