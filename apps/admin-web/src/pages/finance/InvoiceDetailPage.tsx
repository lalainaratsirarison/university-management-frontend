import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, EmptyState, Input, PageHeader, Panel, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { GenerateDocumentLink } from "../../features/documents/GenerateDocumentLink";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { invoiceAmounts, invoiceStatuses, type InvoiceLine } from "@university/mocks/finance/ledgerModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { mockInvoices } from "@university/mocks/finance/mockInvoices";
import { useAdmin } from "../../layouts/AdminLayout";

export function InvoiceDetailPage() {
  const { id } = useParams();
  return <InvoiceDetail id={id ?? ""} key={id} />;
}

function InvoiceDetail({ id }: { id: string }) {
  const { profile, canManageInvoices, canRecordPayments } = useAdmin();
  const [action, setAction] = useState<"issue" | "cancel">();
  const [message, setMessage] = useState("");
  const data = mockFinance.list();
  const invoice = data.invoices.find((entry) => entry.id === id);
  if (!invoice) return <EmptyState title="Facture introuvable" action={<Link to="/finance/factures">Voir les factures</Link>} />;
  const { total, paid, balance } = invoiceAmounts(invoice, data);
  const money = (minor: number) => formatMoney(minor, invoice.currency);
  const columns: Column<InvoiceLine>[] = [
    { id: "label", label: "Charge", render: ({ label, chargeId, chargeCode }) => <div className="ui-item-copy"><strong>{label}</strong>
      <Link to={"/finance/charges/" + chargeId}>{chargeCode}</Link></div> },
    { id: "qty", label: "Qté", render: ({ quantity }) => quantity },
    { id: "unit", label: "Unité", render: ({ unit }) => money(unit) },
    { id: "adjustments", label: "Remise / pénalité", render: ({ discount, penalty }) => money(discount) + " / " + money(penalty) },
    { id: "total", label: "Total", render: ({ total: lineTotal }) => money(lineTotal) },
  ];
  return <div className="ui-dashboard admin-result-print-page">
    <Breadcrumb items={[{ label: "Factures", to: "/finance/factures" }, { label: invoice.number ?? "Brouillon" }]} />
    <PageHeader title={invoice.number ?? "Brouillon de facture"} description={invoice.studentName + " · " + invoice.year}
      action={<div className="ui-inline">
        {invoice.number && <Button variant="outline" onClick={() => window.print()}>Imprimer / PDF</Button>}
        {invoice.status === "issued" && <GenerateDocumentLink kind="invoice" sourceId={invoice.id} />}
        {canManageInvoices && invoice.status === "draft" && <Button onClick={() => setAction("issue")}>Émettre la facture</Button>}
        {canManageInvoices && invoice.status !== "cancelled" && <Button variant="outline" onClick={() => setAction("cancel")}>Annuler la facture</Button>}
        {canRecordPayments && invoice.status === "issued" && balance > 0 && <Link className="ui-button ui-button--primary"
          to={"/finance/paiements/nouveau?etudiant=" + invoice.studentId + "&facture=" + invoice.id}>Enregistrer un paiement</Link>}
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <section className="admin-result-document ui-stack">
      <Panel title="INEDIT Université · Facture de démonstration" action={<Badge>{invoiceStatuses[invoice.status]}</Badge>}>
        <dl className="admin-record-values">
          <div><dt>Numéro</dt><dd>{invoice.number ?? "À attribuer"}</dd></div>
          <div><dt>Étudiant</dt><dd>{invoice.studentName} · {invoice.studentId}</dd></div>
          <div><dt>Année universitaire</dt><dd>{invoice.year}</dd></div>
          {invoice.issuedAt && <div><dt>Émise le</dt><dd>{academicDate(invoice.issuedAt)}</dd></div>}
          <div><dt>Date limite de paiement</dt><dd>{academicDate(invoice.dueDate)}</dd></div>
        </dl>
        {invoice.reason && <p>Motif de l’annulation · {invoice.reason}</p>}
      </Panel>
      <Panel title="Détail de la facture"><DataTable caption="Lignes de la facture" rows={invoice.lines} columns={columns}
        rowKey={({ chargeId }) => chargeId} pageSize={invoice.lines.length} /></Panel>
      <Panel title="Récapitulatif">
        <dl className="admin-record-values"><div><dt>Total</dt><dd>{money(total)}</dd></div><div><dt>Payé</dt><dd>{money(paid)}</dd></div>
          <div><dt>Solde</dt><dd>{invoice.status === "cancelled" ? "—" : money(balance)}</dd></div></dl>
      </Panel>
    </section>
    {action && <AdminFormDialog title={action === "issue" ? "Émettre la facture" : "Annuler la facture"} submit="Confirmer"
      onClose={() => setAction(undefined)} onSave={(form) => {
        if (action === "issue") mockInvoices.issue(id, invoice.revision, profile.id);
        else mockInvoices.cancel(id, invoice.revision, field(form, "reason"), profile.id);
        setMessage(action === "issue" ? "Facture émise." : "Facture annulée.");
      }}>
      {action === "issue" ? <p>Un numéro sera attribué à cette facture et ses lignes seront conservées.</p> :
        <Input label="Motif" name="reason" maxLength={250} required />}
    </AdminFormDialog>}
  </div>;
}
