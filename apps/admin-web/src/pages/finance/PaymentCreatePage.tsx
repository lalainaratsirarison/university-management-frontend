import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Breadcrumb, Button, Input, PageHeader, Panel, Select, Textarea } from "@university/ui";
import { field } from "../../features/academic-structure/StructureEditor";
import { AllocationFields, readAllocations, type AllocationDraft } from "../../features/finance/AllocationFields";
import { chargeBalance, currencies, financeDay, formatMoney, parseMoney, type Currency } from "@university/mocks/finance/financeModels";
import { openCashSession } from "@university/mocks/finance/financeOperations";
import { invoiceAmounts, paymentMethods, requiresReference, type PaymentMethod } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { mockPayments } from "@university/mocks/finance/mockPayments";
import { mockStudents } from "@university/mocks/students/mockStudents";
import { useAdmin } from "../../layouts/AdminLayout";

export function PaymentCreatePage() {
  const { profile } = useAdmin();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const data = mockFinance.list();
  const invoice = data.invoices.find((row) => row.id === params.get("facture") && row.status === "issued");
  const students = [...mockStudents.list()].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  const [studentId, setStudent] = useState(invoice?.studentId ?? params.get("etudiant") ?? "");
  const selectedCurrency = params.get("devise");
  const [currency, setCurrency] = useState<Currency>(invoice?.currency ??
    (selectedCurrency && Object.hasOwn(currencies, selectedCurrency) ? selectedCurrency as Currency : "MGA"));
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [amount, setAmount] = useState(invoice ? String(invoiceAmounts(invoice, data).balance / 100).replace(".", ",") : "");
  const [draft, setDraft] = useState<AllocationDraft>(() => Object.fromEntries((invoice?.lines ?? []).flatMap((line) => {
    const charge = data.charges.find(({ id }) => id === line.chargeId);
    return charge && chargeBalance(charge) > 0 ? [[charge.id, String(chargeBalance(charge) / 100).replace(".", ",")]] : [];
  })));
  const [error, setError] = useState("");
  const charges = data.charges.filter((item) =>
    item.studentId === studentId && item.currency === currency && item.status === "active" && chargeBalance(item) > 0);
  let total = 0;
  let allocated = 0;
  try { total = parseMoney(amount); allocated = readAllocations(draft).reduce((sum, line) => sum + line.amount, 0); } catch { /* La saisie est vérifiée à l’enregistrement. */ }
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Paiements", to: "/finance/paiements" }, { label: "Nouveau paiement" }]} />
    <PageHeader title="Enregistrer un paiement" description="Saisissez un encaissement simulé. La validation mettra à jour le solde des charges." />
    <Panel title="Paiement et affectations">
      <form className="ui-form" onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
          const payment = mockPayments.record({ studentId, currency, amount: parseMoney(amount), method,
            date: field(form, "date"), externalReference: field(form, "reference"), notes: field(form, "notes"), allocations: readAllocations(draft) }, profile.id);
          navigate("/finance/paiements/" + payment.id);
        } catch (failure) { setError((failure as Error).message); }
      }}>
        <div className="admin-settings-fields">
          <Select label="Étudiant" value={studentId} onChange={(event) => { setStudent(event.target.value); setDraft({}); }} required>
            <option value="">Choisir un étudiant</option>
            {students.map(({ id, name }) => <option key={id} value={id}>{name} · {id}</option>)}
          </Select>
          <Select label="Devise" value={currency} onChange={(event) => { setCurrency(event.target.value as Currency); setDraft({}); }}>
            {Object.entries(currencies).map(([id, label]) => <option key={id} value={id}>{id} · {label}</option>)}
          </Select>
          <Input label="Montant versé" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} required />
          <Input label="Date du paiement" name="date" type="date" defaultValue={financeDay()} max={financeDay()} required />
          <Select label="Mode de paiement" value={method} onChange={(event) => setMethod(event.target.value as PaymentMethod)}>
            {Object.entries(paymentMethods).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </Select>
          <Input label="Référence externe" name="reference" required={requiresReference(method)} maxLength={120} />
        </div>
        {method === "cash" && openCashSession(data, profile.id, currency) && <Alert tone="info">Cet encaissement sera rattaché à votre session de caisse ouverte.</Alert>}
        <Textarea label="Observations" name="notes" maxLength={500} rows={2} />
        {studentId && <fieldset className="ui-stack"><legend>Affectations proposées</legend>
          <AllocationFields charges={charges} draft={draft} onChange={setDraft} maximum={total} />
          <p>Affecté · {formatMoney(allocated, currency)}. Crédit après validation · {formatMoney(Math.max(0, total - allocated), currency)}.</p>
        </fieldset>}
        {error && <Alert tone="danger">{error}</Alert>}
        <div className="ui-inline"><Link className="ui-button ui-button--outline" to="/finance/paiements">Annuler</Link><Button type="submit">Enregistrer le paiement</Button></div>
      </form>
    </Panel>
  </div>;
}
