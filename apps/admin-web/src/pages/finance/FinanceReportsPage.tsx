import { useState } from "react";
import { Link } from "react-router-dom";
import { Breadcrumb, Button, DataTable, Input, PageHeader, Panel, Select, type Column } from "@university/ui";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { chargeBalance, currencies, currentSchedule, dueBalance, financeDay, formatMoney, type Currency } from "@university/mocks/finance/financeModels";
import { paymentMethods, postedPayment, type PaymentMethod } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { downloadCsv } from "@university/mocks/import/downloadCsv";

interface Movement { id: string; paymentId: string; number: string; date: string; payer: string; currency: Currency; method: PaymentMethod; amount: number; cash: string }
interface ProgramBalance { key: string; year: string; program: string; currency: Currency; balance: number; overdue: number; discounts: number }

export function FinanceReportsPage() {
  const [currency, setCurrency] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [method, setMethod] = useState("");
  const [operator, setOperator] = useState("");
  const [cashId, setCashId] = useState("");
  const [year, setYear] = useState("");
  const data = mockFinance.list();
  const issuers = new Set([...data.payments.map(({ receivedBy }) => receivedBy), ...data.refunds.flatMap(({ processedBy }) => processedBy ? [processedBy] : [])]);
  const movements: Movement[] = [
    ...data.payments.filter(postedPayment).filter((item) => !operator || item.receivedBy === operator).map((item) => ({
      id: item.id, paymentId: item.id, number: item.number, date: item.date, payer: item.studentName,
      currency: item.currency, method: item.method, amount: item.amount, cash: item.cashSessionId ?? "",
    })),
    ...data.refunds.filter((item) => item.status === "processed" && (!operator || item.processedBy === operator)).flatMap((item) => {
      const payment = data.payments.find(({ id }) => id === item.paymentId);
      return payment && item.processedAt ? [{
        id: item.id, paymentId: payment.id, number: payment.number, date: financeDay(new Date(item.processedAt)), payer: payment.studentName,
        currency: payment.currency, method: item.method, amount: -item.amount, cash: item.cashSessionId ?? "",
      }] : [];
    }),
  ].filter((item) => (!currency || item.currency === currency) && (!method || item.method === method) && (!start || item.date >= start)
    && (!end || item.date <= end) && (!cashId || item.cash === cashId))
    .sort((a, b) => b.date.localeCompare(a.date));
  const programs = new Map<string, ProgramBalance>();
  for (const charge of data.charges.filter((item) => item.status === "active" && (!year || item.year === year) && (!currency || item.currency === currency))) {
    const key = [charge.year, charge.program, charge.currency].join("|");
    const group = programs.get(key) ?? { key, year: charge.year, program: charge.program, currency: charge.currency, balance: 0, overdue: 0, discounts: 0 };
    group.balance += chargeBalance(charge);
    group.overdue += dueBalance(charge, currentSchedule(data, charge.id), financeDay());
    group.discounts += charge.discountMinor;
    programs.set(key, group);
  }
  const totals = new Map<Currency, number>();
  for (const row of movements) totals.set(row.currency, (totals.get(row.currency) ?? 0) + row.amount);
  const columns: Column<Movement>[] = [
    { id: "date", label: "Date", render: ({ date }) => date },
    { id: "reference", label: "Référence", render: (row) => <Link to={"/finance/paiements/" + row.paymentId}>{row.number}</Link> },
    { id: "student", label: "Étudiant", render: ({ payer }) => payer },
    { id: "method", label: "Mode", render: ({ method: value }) => paymentMethods[value] },
    { id: "cash", label: "Caisse", render: ({ cash }) => cash ? <Link to={"/finance/caisse/" + cash}>Session liée</Link> : "—" },
    { id: "amount", label: "Montant net", render: (row) => formatMoney(row.amount, row.currency) },
  ];
  const programColumns: Column<ProgramBalance>[] = [
    { id: "year", label: "Année", render: (row) => row.year },
    { id: "program", label: "Formation", render: (row) => row.program },
    { id: "balance", label: "À recouvrer", render: (row) => formatMoney(row.balance, row.currency) },
    { id: "overdue", label: "En retard", render: (row) => formatMoney(row.overdue, row.currency) },
    { id: "discounts", label: "Remises", render: (row) => formatMoney(row.discounts, row.currency) },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Rapports" }]} />
    <PageHeader title="Rapports financiers" description="Consultez les encaissements validés, les remboursements effectués et les soldes par formation." />
    <FinanceNavigation />
    <Panel title="Journal des mouvements" action={<Button variant="outline" disabled={!movements.length} onClick={() =>
      downloadCsv("mouvements-financiers.csv", [["Date", "Référence", "Étudiant", "Mode", "Devise", "Unités minimales", "Session de caisse"],
        ...movements.map((row) => [row.date, row.number, row.payer, paymentMethods[row.method], row.currency, String(row.amount), row.cash])])
    }>Exporter les mouvements</Button>}>
      <div className="admin-settings-fields">
        <Input label="Du" type="date" value={start} max={end || undefined} onChange={(event) => setStart(event.target.value)} />
        <Input label="Au" type="date" value={end} min={start || undefined} onChange={(event) => setEnd(event.target.value)} />
        <Select label="Devise" value={currency} onChange={(event) => setCurrency(event.target.value)}>
          <option value="">Toutes les devises</option>{Object.keys(currencies).map((code) => <option key={code}>{code}</option>)}
        </Select>
        <Select label="Mode de paiement" value={method} onChange={(event) => setMethod(event.target.value)}>
          <option value="">Tous les modes</option>{Object.entries(paymentMethods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
        <Select label="Opérateur" value={operator} onChange={(event) => setOperator(event.target.value)}>
          <option value="">Tous les opérateurs</option>{[...issuers].map((id) => <option key={id}>{id}</option>)}
        </Select>
        <Select label="Session de caisse" value={cashId} onChange={(event) => setCashId(event.target.value)}>
          <option value="">Toutes les sessions</option>
          {data.cashSessions.map((row) => <option value={row.id} key={row.id}>{row.currency} · {row.operatorId} · {financeDay(new Date(row.openedAt))}</option>)}
        </Select>
      </div>
      {[...totals].map(([code, amount]) => <p key={code}>Encaissements nets · {formatMoney(amount, code)}</p>)}
      <DataTable key={[start, end, currency, method, operator, cashId].join("|")} caption="Mouvements financiers" rows={movements} columns={columns} rowKey={({ id }) => id} />
    </Panel>
    <Panel title="Soldes par formation" action={<Button variant="outline" disabled={!programs.size} onClick={() =>
      downloadCsv("soldes-par-formation.csv", [["Année", "Formation", "Devise", "Solde (unités minimales)", "En retard", "Remises"],
        ...[...programs.values()].map((row) => [row.year, row.program, row.currency, String(row.balance), String(row.overdue), String(row.discounts)])])
    }>Exporter les soldes</Button>}>
      <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
        <option value="">Toutes les années</option>{[...new Set(data.charges.map((row) => row.year))].map((value) => <option key={value}>{value}</option>)}
      </Select>
      <DataTable key={year + currency} caption="Soldes par formation" rows={[...programs.values()]} columns={programColumns} rowKey={({ key }) => key} />
    </Panel>
  </div>;
}
