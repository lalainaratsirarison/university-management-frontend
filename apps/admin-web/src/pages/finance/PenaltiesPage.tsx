import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Alert, Badge, Breadcrumb, Button, DataTable, PageHeader, Panel, type Column } from "@university/ui";
import { AdminFormDialog } from "../../components/AdminFormDialog";
import { academicDate } from "@university/mocks/academic-years/mockAcademicYears";
import { FinanceNavigation } from "../../features/finance/FinanceNavigation";
import { PenaltyPreview } from "../../features/finance/PenaltyPreview";
import { PenaltyRuleEditor } from "../../features/finance/PenaltyRuleEditor";
import { formatMoney } from "@university/mocks/finance/financeModels";
import { penaltyKinds, type Penalty, type PenaltyRule } from "@university/mocks/finance/financeOperations";
import { mockAdjustments } from "@university/mocks/finance/mockAdjustments";
import { mockFinance } from "@university/mocks/finance/mockFinance";
import { useAdmin } from "../../layouts/AdminLayout";

type Action = "new" | "preview" | { kind: "edit" | "toggle"; rule: PenaltyRule };

export function PenaltiesPage() {
  const { profile, canConfigureFinance, canApplyPenalty } = useAdmin();
  const [params] = useSearchParams();
  const chargeId = params.get("charge") ?? "";
  const [action, setAction] = useState<Action | undefined>(() => chargeId ? "preview" : undefined);
  const [message, setMessage] = useState("");
  const data = mockFinance.list();
  const rules: Column<PenaltyRule>[] = [
    { id: "rule", label: "Règle", render: ({ name, code, currency }) => <div className="ui-item-copy"><strong>{name}</strong><small>{code} · {currency}</small></div> },
    { id: "calculation", label: "Calcul", render: (rule) => <div className="ui-item-copy"><strong>{penaltyKinds[rule.kind]}</strong>
      <small>{rule.kind === "rate" ? rule.value / 100 + " %" : formatMoney(rule.value, rule.currency)} · grâce {rule.grace} j · plafond {formatMoney(rule.cap, rule.currency)}</small></div> },
    { id: "period", label: "Période", render: ({ start, end }) => academicDate(start) + " – " + academicDate(end) },
    { id: "state", label: "Statut", render: ({ active }) => <Badge variant={active ? "success" : "default"}>{active ? "Active" : "Désactivée"}</Badge> },
  ];
  if (canConfigureFinance) rules.push({ id: "actions", label: "Actions", render: (rule) => <div className="ui-inline">
    {!data.penalties.some(({ ruleId }) => ruleId === rule.id) && <Button size="sm" variant="outline" onClick={() => setAction({ kind: "edit", rule })}>Modifier</Button>}
    <Button size="sm" variant="ghost" onClick={() => setAction({ kind: "toggle", rule })}>{rule.active ? "Désactiver" : "Réactiver"}</Button>
  </div> });
  const applied: Column<Penalty>[] = [
    { id: "charge", label: "Charge", render: (item) => {
      const charge = data.charges.find(({ id }) => id === item.chargeId);
      return charge && <div className="ui-item-copy"><Link to={"/finance/charges/" + charge.id}>{charge.code}</Link><small>{charge.studentName}</small></div>;
    } },
    { id: "rule", label: "Règle", render: ({ ruleName }) => ruleName },
    { id: "day", label: "Date de référence", render: ({ day }) => academicDate(day) },
    { id: "amount", label: "Montant", render: (item) => {
      const charge = data.charges.find(({ id }) => id === item.chargeId);
      return charge ? formatMoney(item.amount, charge.currency) : "—";
    } },
  ];
  return <div className="ui-dashboard">
    <Breadcrumb items={[{ label: "Scolarité financière", to: "/finance" }, { label: "Pénalités" }]} />
    <PageHeader title="Pénalités de retard" description="Configurez les règles, simulez le calcul et consultez les applications."
      action={<div className="ui-inline">
        <Button variant="outline" onClick={() => setAction("preview")}>Simuler une pénalité</Button>
        {canConfigureFinance && <Button onClick={() => setAction("new")}>Nouvelle règle</Button>}
      </div>} />
    <FinanceNavigation />
    {message && <Alert tone="success">{message}</Alert>}
    <Panel title="Règles de pénalité"><DataTable caption="Règles de pénalité" columns={rules} rows={data.penaltyRules} rowKey={({ id }) => id} /></Panel>
    <Panel title="Historique des pénalités"><DataTable caption="Pénalités appliquées" columns={applied}
      rows={data.penalties.filter((item) => !chargeId || item.chargeId === chargeId)} rowKey={({ id }) => id} /></Panel>
    {(action === "new" || (action && typeof action === "object" && action.kind === "edit")) &&
      <PenaltyRuleEditor rule={action === "new" ? undefined : action.rule} actorId={profile.id}
        onClose={() => setAction(undefined)} onSave={() => setMessage("Règle enregistrée.")} />}
    {action === "preview" && <PenaltyPreview data={data} initialCharge={chargeId} actorId={profile.id} canApply={canApplyPenalty}
      onClose={() => setAction(undefined)} onSave={() => setMessage("Pénalité appliquée.")} />}
    {action && typeof action === "object" && action.kind === "toggle" &&
      <AdminFormDialog title={action.rule.active ? "Désactiver la règle" : "Réactiver la règle"} submit="Confirmer"
        onClose={() => setAction(undefined)} onSave={() => {
          mockAdjustments.setRuleActive(action.rule.id, action.rule.revision, !action.rule.active, profile.id);
          setMessage("Statut de la règle mis à jour.");
        }}><p>{action.rule.name} · Les pénalités déjà appliquées restent dans l’historique.</p></AdminFormDialog>}
  </div>;
}
