import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, EmptyState, Input, PageHeader, Panel, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { field } from "../../features/academic-structure/StructureEditor";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { ScheduleEditor } from "../../features/finance/ScheduleEditor";
import { financeDay, formatMoney, type Installment } from "@university/mocks/finance/financeModels";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { useAdmin } from "../../layouts/AdminLayout";

export function ScheduleDetailPage() {
  const { id } = useParams();
  return <ScheduleDetail id={id ?? ""} key={id} />;
}

function ScheduleDetail({ id }: { id: string }) {
  const { profile, canManageCharges } = useAdmin();
  const [action, setAction] = useState<"edit" | "active" | "cancelled">();
  const [message, setMessage] = useState("");
  const data = mockFinance.list();
  const schedule = data.schedules.find((entry) => entry.id === id);
  const charge = data.charges.find((entry) => entry.id === schedule?.chargeId);
  if (!charge || !schedule) return <EmptyState title="Échéancier introuvable" action={<Link to="/finance/echeanciers">Voir les échéanciers</Link>} />;
  const editable = canManageCharges && charge.status === "active" && schedule.status !== "cancelled" && (!charge.paidMinor || schedule.status === "draft");
  const today = financeDay();
  const columns: Column<Installment>[] = [
    { id: "date", label: "Date d’échéance", render: ({ dueDate }) => academicDate(dueDate) },
    { id: "amount", label: "Montant", render: ({ amountMinor }) => formatMoney(amountMinor, charge.currency) },
    { id: "paid", label: "Payé", render: ({ paidMinor }) => formatMoney(paidMinor, charge.currency) },
    { id: "balance", label: "Solde", render: ({ amountMinor, paidMinor }) => schedule.status === "cancelled" ? "—" : formatMoney(amountMinor - paidMinor, charge.currency) },
    { id: "state", label: "Statut", render: ({ amountMinor, paidMinor, dueDate }) => {
      if (schedule.status === "cancelled") return <Badge>Annulée</Badge>;
      if (schedule.status === "draft") return <Badge>Prévue</Badge>;
      if (paidMinor === amountMinor) return <Badge variant="success">Payée</Badge>;
      return dueDate < today ? <Badge variant="warning">En retard</Badge> : <Badge>À venir</Badge>;
    } },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Échéanciers", to: "/finance/echeanciers" }, { label: charge.code }]} />
    <PageHeader title={"Échéancier de " + charge.studentName} description={charge.code + " · " + charge.feeLabel + " · V" + schedule.version}
      context={<Badge>{schedule.status === "active" ? "Actif" : schedule.status === "cancelled" ? "Annulé" : "Brouillon"}</Badge>}
      action={editable && <div className="ui-inline">
        {schedule.status === "draft" && !charge.paidMinor && <>
          <Button variant="outline" onClick={() => setAction("edit")}>Modifier l’échéancier</Button>
          <Button onClick={() => setAction("active")}>Activer l’échéancier</Button>
        </>}
        <Button variant="outline" onClick={() => setAction("cancelled")}>Annuler l’échéancier</Button>
      </div>} />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Calendrier des échéances" action={<Link to={"/finance/charges/" + charge.id}>Consulter la charge</Link>}>
      {schedule.reason && <p>Motif de l’annulation · {schedule.reason}</p>}
      <DataTable caption="Calendrier des échéances" columns={columns} rows={schedule.installments} rowKey={({ id: itemId }) => itemId} />
    </Panel>
    {action === "edit" && <ScheduleEditor charge={charge} schedule={schedule} actorId={profile.id} onClose={() => setAction(undefined)}
      onSave={() => setMessage("Échéancier enregistré.")} />}
    {action && action !== "edit" && <AdminFormDialog title={action === "active" ? "Activer l’échéancier" : "Annuler l’échéancier"}
      submit="Confirmer" onClose={() => setAction(undefined)} onSave={(form) => {
        mockFinance.changeSchedule(schedule.id, schedule.revision, action, profile.id, field(form, "reason"));
        setMessage(action === "active" ? "Échéancier activé." : "Échéancier annulé.");
      }}>
      {action === "active" ? <p>Le suivi des impayés utilisera les dates et montants de cet échéancier.</p> :
        <><p>La charge restera active avec son échéance initiale.</p><Input label="Motif" name="reason" maxLength={240} required /></>}
    </AdminFormDialog>}
  </div>;
}
