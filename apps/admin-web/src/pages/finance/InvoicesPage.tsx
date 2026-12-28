import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Badge, Breadcrumb, Button, DataTable, Input, PageHeader, Panel, SearchInput, Select, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { chargeNet, financeDay, formatMoney } from "@university/mocks/finance/financeModels";
import { invoiceAmounts, invoiceStatuses, type Invoice } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { billableCharges, mockInvoices } from "@university/mocks/finance/mockInvoices";
import { normalizeSearch } from "@university/mocks/roles/models";
import { useAdmin } from "../../layouts/AdminLayout";

export function InvoicesPage() {
  const { profile, canManageInvoices } = useAdmin();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const filterId = params.get("etudiant");
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState("");
  const [query, setQuery] = useState("");
  const data = mockFinance.list();
  const charges = billableCharges(data).filter((row) => !filterId || row.studentId === filterId);
  const groupOf = ({ studentId, year, currency }: typeof charges[number]) => [studentId, year, currency].join("|");
  const groups = new Map(charges.map((row) => [groupOf(row), row]));
  const rows = data.invoices.filter((row) => (!filterId || row.studentId === filterId)
    && normalizeSearch([row.number, row.studentName, row.studentId, row.year].join(" ")).includes(normalizeSearch(query)));
  const columns: Column<Invoice>[] = [
    { id: "number", label: "Facture", render: (row) => <Link to={"/finance/factures/" + row.id}>{row.number ?? "Brouillon · " + row.studentName}</Link> },
    { id: "student", label: "Étudiant", render: ({ studentName, year }) => <div className="ui-item-copy"><strong>{studentName}</strong><small>{year}</small></div> },
    { id: "total", label: "Total", render: (row) => formatMoney(invoiceAmounts(row, data).total, row.currency) },
    { id: "balance", label: "Solde", render: (row) => row.status === "issued" ? formatMoney(invoiceAmounts(row, data).balance, row.currency) : "—" },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "issued" ? "success" : "default"}>{invoiceStatuses[status]}</Badge> },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Factures" }]} />
    <PageHeader title="Factures" description="Regroupez les charges d’un dossier et émettez un avis de paiement numéroté."
      action={canManageInvoices && <Button disabled={!groups.size} onClick={() => { setSelected(""); setCreating(true); }}>Nouvelle facture</Button>} />
    <FinanceNavigation />
    <Panel title="Factures et avis de paiement">
      <SearchInput label="Rechercher une facture" value={query} onChange={(event) => setQuery(event.target.value)} />
      <DataTable key={query} caption="Factures" columns={columns} rows={rows} rowKey={({ id }) => id} />
    </Panel>
    {creating && <AdminFormDialog title="Nouvelle facture" onClose={() => setCreating(false)} onSave={(form) => {
      const invoice = mockInvoices.create(form.getAll("charge").map(String), field(form, "due"), profile.id);
      navigate("/finance/factures/" + invoice.id);
    }}>
      <Select label="Dossier à facturer" value={selected} onChange={(event) => setSelected(event.target.value)} required>
        <option value="">Choisir un étudiant, une année et une devise</option>
        {[...groups].map(([key, row]) => <option key={key} value={key}>{row.studentName} · {row.year} · {row.currency}</option>)}
      </Select>
      {selected && <fieldset className="ui-stack" key={selected}><legend>Charges à facturer</legend>
        {charges.filter((row) => groupOf(row) === selected).map((row) => <label key={row.id} className="ui-inline">
          <input type="checkbox" name="charge" value={row.id} defaultChecked />
          {row.code} · {row.feeLabel} · {formatMoney(chargeNet(row), row.currency)}
        </label>)}
      </fieldset>}
      <Input label="Date limite de paiement" name="due" type="date" defaultValue={financeDay()} required />
    </AdminFormDialog>}
  </div>;
}
