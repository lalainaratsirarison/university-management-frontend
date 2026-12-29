import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Badge, countViews, DataTable, FilterBar, ListLayout, ListPreview, ListViews, PageHeader, SearchInput, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { paymentMethods, paymentStatuses, type Payment } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function PaymentsPage() {
  const { canRecordPayments } = useAdmin();
  const [params, setParams] = useSearchParams();
  const student = params.get("etudiant");
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState<string>();
  const filtered = mockFinance.list().payments.filter((row) => (!student || row.studentId === student) && normalizeSearch([row.number, row.studentName, row.studentId, row.externalReference].join(" ")).includes(normalizeSearch(query)));
  const rows = filtered.filter((entry) => !status || entry.status === status);
  const shown = rows.find(({ id }) => id === current) ?? rows[0];
  const columns: Column<Payment>[] = [
    { id: "payment", label: "Paiement", render: ({ id, number }) => <Link to={"/finance/paiements/" + id}>{number}</Link> },
    { id: "date", label: "Date", render: ({ date }) => academicDate(date) },
    { id: "student", label: "Étudiant", render: ({ studentName }) => studentName },
    { id: "amount", label: "Montant", render: ({ amount, currency }) => formatMoney(amount, currency) },
    { id: "method", label: "Mode", render: ({ method }) => paymentMethods[method] },
    { id: "status", label: "Statut", render: ({ status: value }) => <Badge variant={value === "validated" ? "success" : value === "pending" ? "warning" : "default"}>{paymentStatuses[value]}</Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Paiements"
      action={canRecordPayments && <Link className="ui-button ui-button--primary" to={"/finance/paiements/nouveau" + (student ? "?etudiant=" + encodeURIComponent(student) : "")}>Nouveau paiement</Link>} />
    <FinanceNavigation />
    <ListViews label="Statut du paiement" value={status} onChange={setStatus}
      views={countViews(filtered, paymentStatuses, (entry) => entry.status, "Tous")} />
    <FilterBar result={rows.length + (rows.length > 1 ? " paiements" : " paiement")}
      onReset={query || status || student ? () => { setQuery(""); setStatus(""); setParams({}, { replace: true }); } : undefined}
      search={<SearchInput label="Rechercher un paiement" value={query} onChange={(event) => setQuery(event.target.value)} />} />
    <ListLayout preview={shown && <ListPreview label="Aperçu du paiement" name={shown.studentName} detail={shown.number} facts={[
      ["Matricule", shown.studentId], ["Date", academicDate(shown.date)], ["Montant", formatMoney(shown.amount, shown.currency)],
      ["Mode", paymentMethods[shown.method]], ["Référence externe", shown.externalReference || "Aucune"],
      ["Statut", <Badge variant={shown.status === "validated" ? "success" : shown.status === "pending" ? "warning" : "default"}>{paymentStatuses[shown.status]}</Badge>],
    ]} action={<Link to={"/finance/paiements/" + shown.id} className="ui-button ui-button--outline">Ouvrir le paiement</Link>} />}>
      <DataTable key={query + status} caption="Paiements" rows={rows} columns={columns} rowKey={({ id }) => id}
        selected={shown?.id} onSelect={({ id }) => setCurrent(id)} />
    </ListLayout>
  </div>;
}
