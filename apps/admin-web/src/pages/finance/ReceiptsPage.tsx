import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge, DataTable, FilterBar, ListLayout, PageHeader, SearchInput, type Column } from "@university/ui";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { paymentStatuses, type Receipt } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { studentDate } from "@university/mocks/students/models";

export function ReceiptsPage() {
  const [query, setQuery] = useState("");
  const data = mockFinance.list();
  const payments = new Map(data.payments.map((row) => [row.id, row]));
  const rows = data.receipts.filter(({ number, paymentId }) => normalizeSearch(
    [number, payments.get(paymentId)?.number, payments.get(paymentId)?.studentName].join(" ")).includes(normalizeSearch(query)));
  const columns: Column<Receipt>[] = [
    { id: "receipt", label: "Reçu", render: ({ id, number }) => <Link to={"/finance/recus/" + id}>{number}</Link> },
    { id: "student", label: "Étudiant", render: ({ paymentId }) => payments.get(paymentId)?.studentName ?? "—" },
    { id: "date", label: "Émis le", render: ({ issuedAt }) => studentDate.format(new Date(issuedAt)) },
    { id: "amount", label: "Montant", render: ({ paymentId }) => {
      const payment = payments.get(paymentId);
      return payment ? formatMoney(payment.amount, payment.currency) : "—";
    } },
    { id: "status", label: "État du paiement", render: ({ paymentId }) => {
      const payment = payments.get(paymentId);
      return payment && <Badge>{paymentStatuses[payment.status]}</Badge>;
    } },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Reçus de paiement" />
    <FinanceNavigation />
    <FilterBar result={rows.length + (rows.length > 1 ? " reçus" : " reçu")} onReset={query ? () => setQuery("") : undefined}
      search={<SearchInput label="Rechercher un reçu" value={query} onChange={(event) => setQuery(event.target.value)} />} />
    <ListLayout>
      <DataTable key={query} caption="Reçus" columns={columns} rows={rows} rowKey={({ id }) => id} />
    </ListLayout>
  </div>;
}
