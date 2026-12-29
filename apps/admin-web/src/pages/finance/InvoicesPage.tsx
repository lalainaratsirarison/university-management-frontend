import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Badge, Button, countViews, DataTable, FilterBar, Input, ListLayout, ListPreview, ListViews, PageHeader, SearchInput, Select, type Column } from "@university/ui";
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
  const [params, setParams] = useSearchParams();
  const filterId = params.get("etudiant");
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [current, setCurrent] = useState<string>();
  const data = mockFinance.list();
  const charges = billableCharges(data).filter((row) => !filterId || row.studentId === filterId);
  const groupOf = ({ studentId, year, currency }: typeof charges[number]) => [studentId, year, currency].join("|");
  const groups = new Map(charges.map((row) => [groupOf(row), row]));
  const filtered = data.invoices.filter((row) => (!filterId || row.studentId === filterId)
    && normalizeSearch([row.number, row.studentName, row.studentId, row.year].join(" ")).includes(normalizeSearch(query)));
  const rows = filtered.filter((row) => !status || row.status === status);
  const shown = rows.find(({ id }) => id === current) ?? rows[0];
  const columns: Column<Invoice>[] = [
    { id: "number", label: "Facture", render: (row) => <Link to={"/finance/factures/" + row.id}>{row.number ?? "Brouillon · " + row.studentName}</Link> },
    { id: "student", label: "Étudiant", render: ({ studentName }) => studentName },
    { id: "year", label: "Année", render: ({ year }) => year },
    { id: "total", label: "Total", render: (row) => formatMoney(invoiceAmounts(row, data).total, row.currency) },
    { id: "balance", label: "Solde", render: (row) => row.status === "issued" ? formatMoney(invoiceAmounts(row, data).balance, row.currency) : "—" },
    { id: "status", label: "Statut", render: ({ status }) => <Badge variant={status === "issued" ? "success" : "default"}>{invoiceStatuses[status]}</Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Factures"
      action={canManageInvoices && <Button disabled={!groups.size} onClick={() => { setSelected(""); setCreating(true); }}>Nouvelle facture</Button>} />
    <FinanceNavigation />
    <ListViews label="Statut de la facture" value={status} onChange={setStatus} views={countViews(filtered, invoiceStatuses, (row) => row.status, "Toutes")} />
    <FilterBar result={rows.length + (rows.length > 1 ? " factures" : " facture")} onReset={query || status || filterId ? () => { setQuery(""); setStatus(""); setParams({}, { replace: true }); } : undefined}
      search={<SearchInput label="Rechercher une facture" value={query} onChange={(event) => setQuery(event.target.value)} />} />
    <ListLayout preview={shown && <ListPreview label="Aperçu de la facture" name={shown.studentName} detail={shown.number ?? "Brouillon"} facts={[
      ["Matricule", shown.studentId], ["Année", shown.year], ["Total", formatMoney(invoiceAmounts(shown, data).total, shown.currency)],
      ["Solde", shown.status === "issued" ? formatMoney(invoiceAmounts(shown, data).balance, shown.currency) : "À l’émission"],
      ["Statut", <Badge variant={shown.status === "issued" ? "success" : "default"}>{invoiceStatuses[shown.status]}</Badge>],
    ]} action={<Link to={"/finance/factures/" + shown.id} className="ui-button ui-button--outline">Ouvrir la facture</Link>} />}>
      <DataTable key={query + status} caption="Factures" columns={columns} rows={rows} rowKey={({ id }) => id}
        selected={shown?.id} onSelect={({ id }) => setCurrent(id)} />
    </ListLayout>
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
