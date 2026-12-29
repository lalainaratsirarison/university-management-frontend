import { useState } from "react";
import { Link } from "react-router-dom";
import { DataTable, FilterBar, Input, ListLayout, PageHeader, Select, type Column } from "@university/ui";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { type Charge, currentSchedule, dueBalance, financeDay, formatMoney } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";

export function OverdueChargesPage() {
  const data = mockFinance.list();
  const [date, setDate] = useState(financeDay);
  const [year, setYear] = useState("");
  const day = date || financeDay();
  const entries = data.charges.filter((row) => !year || row.year === year)
    .map((charge) => ({ charge, amount: dueBalance(charge, currentSchedule(data, charge.id), day) }))
    .filter(({ amount }) => amount > 0);
  const columns: Column<{ charge: Charge; amount: number }>[] = [
    { id: "student", label: "Étudiant", render: ({ charge }) => <div className="ui-item-copy"><strong>{charge.studentName}</strong><small>{charge.studentId} · {charge.year}</small></div> },
    { id: "charge", label: "Charge", render: ({ charge }) => <Link to={"/finance/charges/" + charge.id}>{charge.code} · {charge.feeLabel}</Link> },
    { id: "overdue", label: "Solde en retard", render: ({ charge, amount }) => formatMoney(amount, charge.currency) },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Impayés" />
    <FinanceNavigation />
    <FilterBar result={entries.length + (entries.length > 1 ? " charges en retard" : " charge en retard")}
      onReset={year ? () => setYear("") : undefined}>
      <Input label="Date de référence" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      <Select label="Année universitaire" value={year} onChange={(event) => setYear(event.target.value)}>
        <option value="">Toutes les années</option>{[...new Set(data.charges.map((row) => row.year))].map((id) => <option key={id}>{id}</option>)}
      </Select>
    </FilterBar>
    <ListLayout>
      <DataTable key={day + year} caption="Charges en retard" columns={columns} rows={entries} rowKey={({ charge }) => charge.id} />
    </ListLayout>
  </div>;
}
