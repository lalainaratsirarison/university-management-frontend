import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Badge, Breadcrumb, DataTable, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { paymentMethods, paymentStatuses, type Payment } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function PaymentsPage() {
  const { canRecordPayments } = useAdmin();
  const [params] = useSearchParams();
  const student = params.get("etudiant");
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const rows = mockFinance.list().payments.filter((row) => (!student || row.studentId === student) && (!status || row.status === status)
    && normalizeSearch([row.number, row.studentName, row.studentId, row.externalReference].join(" ")).includes(normalizeSearch(query)));
  const columns: Column<Payment>[] = [
    { id: "payment", label: "Paiement", render: ({ id, number, date }) => <div className="ui-item-copy"><Link to={"/finance/paiements/" + id}>{number}</Link><small>{academicDate(date)}</small></div> },
    { id: "student", label: "Étudiant", render: ({ studentName, studentId }) => <div className="ui-item-copy"><strong>{studentName}</strong><small>{studentId}</small></div> },
    { id: "amount", label: "Montant", render: ({ amount, currency }) => formatMoney(amount, currency) },
    { id: "method", label: "Mode", render: ({ method }) => paymentMethods[method] },
    { id: "status", label: "Statut", render: ({ status: value }) => <Badge variant={value === "validated" ? "success" : value === "pending" ? "warning" : "default"}>{paymentStatuses[value]}</Badge> },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Paiements" }]} />
    <PageHeader title="Paiements" description="Vérifiez les encaissements simulés, leurs affectations et les crédits étudiants."
      action={canRecordPayments && <Link className="ui-button ui-button--primary" to={"/finance/paiements/nouveau" + (student ? "?etudiant=" + encodeURIComponent(student) : "")}>Nouveau paiement</Link>} />
    <FinanceNavigation />
    <Panel title="Journal des paiements">
      <div className="admin-settings-fields">
        <SearchInput label="Rechercher un paiement" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Select label="Statut" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(paymentStatuses).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </Select>
      </div>
      <DataTable key={query + status} caption="Paiements" rows={rows} columns={columns} rowKey={({ id }) => id} />
    </Panel>
  </div>;
}
