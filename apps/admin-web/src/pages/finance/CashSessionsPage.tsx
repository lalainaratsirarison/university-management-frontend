import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge, Button, countViews, DataTable, Input, ListLayout, ListViews, PageHeader, Select, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { currencies, formatMoney, parseMoney, type Currency } from "@university/mocks/finance/financeModels";
import { cashTotals, type CashSession } from "@university/mocks/finance/financeOperations";
import { mockCash } from "@university/mocks/finance/mockCash";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { useAdmin } from "../../layouts/AdminLayout";

export function CashSessionsPage() {
  const { profile, accounts, canOperateCash } = useAdmin();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [status, setStatus] = useState("");
  const data = mockFinance.list();
  const formatter = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Indian/Antananarivo" });
  const columns: Column<CashSession>[] = [
    { id: "session", label: "Session", render: (row) => <div className="ui-item-copy">
      <Link to={"/finance/caisse/" + row.id}>{formatter.format(new Date(row.openedAt))}</Link><small>{row.currency}</small></div> },
    { id: "operator", label: "Opérateur", render: ({ operatorId }) => {
      const account = accounts.find(({ id }) => id === operatorId);
      return account ? account.firstName + " " + account.lastName : operatorId;
    } },
    { id: "balance", label: "Montant théorique", render: (row) => formatMoney(row.closing?.expected ?? cashTotals(data, row).expected, row.currency) },
    { id: "difference", label: "Écart de clôture", render: (row) => row.closing ? formatMoney(row.closing.difference, row.currency) : "—" },
    { id: "status", label: "Statut", render: ({ closing }) => <Badge variant={closing ? "default" : "success"}>{closing ? "Clôturée" : "Ouverte"}</Badge> },
  ];
  return <div className="ui-list-page">
    <PageHeader title="Sessions de caisse"
      action={canOperateCash && <Button onClick={() => setCreating(true)}>Ouvrir une caisse</Button>} />
    <FinanceNavigation />
    <ListViews label="Statut de la caisse" value={status} onChange={setStatus}
      views={countViews(data.cashSessions, { open: "Ouvertes", closed: "Clôturées" }, (row) => row.closing ? "closed" : "open", "Toutes")} />
    <ListLayout>
      <DataTable key={status} caption="Sessions de caisse" columns={columns} rows={data.cashSessions.filter((row) => !status || Boolean(row.closing) === (status === "closed"))}
        rowKey={({ id }) => id} />
    </ListLayout>
    {creating && <AdminFormDialog title="Ouvrir une caisse" onClose={() => setCreating(false)} onSave={(form) => {
      const session = mockCash.open(field(form, "currency") as Currency, parseMoney(field(form, "opening")), profile.id);
      navigate("/finance/caisse/" + session.id);
    }}>
      <Select label="Devise" name="currency">{Object.entries(currencies).map(([value, label]) => <option key={value} value={value}>{value} · {label}</option>)}</Select>
      <Input label="Fonds d’ouverture" name="opening" defaultValue="0" inputMode="decimal" required />
    </AdminFormDialog>}
  </div>;
}
